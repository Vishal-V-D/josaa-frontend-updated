import os
from flask import Flask, request, jsonify
from flask_cors import CORS
from supabase import create_client, Client
import google.generativeai as genai
import json
import httpx
from selectolax.parser import HTMLParser
from bs4 import BeautifulSoup

app = Flask(__name__)
CORS(app)

# Replace with your Supabase URL and Key
SUPABASE_URL = "https://drdxhvqstjlxguyqpetq.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRyZHhodnFzdGpseGd1eXFwZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyOTI0NTksImV4cCI6MjA2OTg2ODQ1OX0.xd8YlNV8qV58-n1BG5jvcMGmtkH5dWUh92xzKR4JAnI"
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

# Replace with your Gemini API Key
genai.configure(api_key="AIzaSyBSrJw9n_WM8zHIsOQzxNSoCePUaOfJ4iQ")
model = genai.GenerativeModel('gemini-2.0-flash')

# --- Web Scraping Logic ---
URL = "https://josaa.admissions.nic.in/applicant/seatmatrix/seatmatrixinfo.aspx"
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
    "Referer": URL
}

def clean_name(name):
    """
    Performs a simple, reliable normalization for comparison.
    """
    return ' '.join(name.lower().strip().replace(' ', ' ').split())

def get_viewstate(response_text):
    html = HTMLParser(response_text)
    viewstate_elem = html.css_first("input#__VIEWSTATE")
    viewstate = viewstate_elem.attributes.get('value', '') if viewstate_elem else ''
    eventvalidation_elem = html.css_first("input#__EVENTVALIDATION")
    eventvalidation = eventvalidation_elem.attributes.get('value', '') if eventvalidation_elem else ''
    return viewstate, eventvalidation

def parse_dropdown(response_text, select_id):
    html = HTMLParser(response_text)
    options = html.css(f"select#{select_id} > option")
    parsed_options = []
    for opt in options:
        if opt.attributes.get('value', ''):
            parsed_options.append({"value": opt.attributes.get('value', ''), "name": opt.text(strip=True)})
    return parsed_options

def parse_table(response_text):
    soup = BeautifulSoup(response_text, 'html.parser')
    table = soup.find('table', {'id': 'GridView1'})
    if not table:
        return []
    
    grid = []
    row_spans = {}
    
    for row in table.find_all('tr'):
        current_row = []
        col_index = 0
        
        while col_index in row_spans:
            cell_info = row_spans[col_index]
            current_row.append(cell_info['text'])
            cell_info['rows_left'] -= 1
            if cell_info['rows_left'] == 0:
                del row_spans[col_index]
            col_index += 1
        
        for cell in row.find_all(['td', 'th']):
            text = cell.get_text(strip=True)
            rowspan = int(cell.get('rowspan', 1))
            colspan = int(cell.get('colspan', 1))
            
            while col_index in row_spans and col_index < 100:
                current_row.append("")
                col_index += 1
            
            for _ in range(colspan):
                current_row.append(text)
                if rowspan > 1:
                    row_spans[col_index] = {'text': text, 'rows_left': rowspan - 1}
                col_index += 1
        
        while col_index < len(grid[0]) if grid else 0:
            if col_index in row_spans:
                cell_info = row_spans[col_index]
                current_row.append(cell_info['text'])
                cell_info['rows_left'] -= 1
                if cell_info['rows_left'] == 0:
                    del row_spans[col_index]
            else:
                current_row.append("")
            col_index += 1
        
        grid.append(current_row)
        
    return grid

def get_full_college_name_from_gemini(college_name):
    """
    Uses Gemini to infer the full name of a college from an acronym.
    """
    prompt = f"What is the full name of the college '{college_name}'? Just give me the full name, do not add any extra text or formatting."
    try:
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        print(f"Error getting full college name from Gemini: {e}")
        return college_name # Fallback to original name

def get_institute_type_from_gemini(college_name):
    """
    Uses Gemini to infer the institute type (IIT, NIT, IIIT, GFTI) from the college name.
    """
    prompt = f"What is the institute type for {college_name}? (e.g., IIT, NIT, IIIT, GFTI). Just give me the acronym."
    try:
        response = model.generate_content(prompt)
        return response.text.strip().upper()
    except Exception as e:
        print(f"Error getting institute type from Gemini: {e}")
        return "ALL"

def scrape_josaa_seat_matrix(college_name):
    """
    Scrapes the JoSAA website for branch and seat matrix data for a given college.
    """
    try:
        # Step 0: Get the full college name from Gemini for accurate matching
        full_college_name = get_full_college_name_from_gemini(college_name)
        print(f"Starting scraping for: {college_name} (Full Name: {full_college_name})")
        cleaned_query_name = clean_name(full_college_name)

        with httpx.Client(headers=HEADERS) as client:
            # Step 1: Get initial data
            print("Step 1: Fetching initial page to get ViewState and EventValidation.")
            response = client.get(URL)
            response.raise_for_status()
            viewstate, eventvalidation = get_viewstate(response.text)

            # Step 2: Use Gemini to find the institute type and post with it
            institute_type = get_institute_type_from_gemini(full_college_name)
            print(f"Step 2: Posting with institute type '{institute_type}' to get a list of relevant institutes.")
            payload_inst_type = {
                "__EVENTTARGET": "ctl00$ContentPlaceHolder1$ddlInstType",
                "__EVENTARGUMENT": "",
                "__VIEWSTATE": viewstate,
                "__EVENTVALIDATION": eventvalidation,
                "ctl00$ContentPlaceHolder1$ddlInstType": institute_type,
                "ctl00$ContentPlaceHolder1$ddlInstitute": "",
                "ctl00$ContentPlaceHolder1$ddlBranch": ""
            }
            response = client.post(URL, data=payload_inst_type)
            response.raise_for_status()
            viewstate_inst, eventvalidation_inst = get_viewstate(response.text)
            institutes = parse_dropdown(response.text, "ctl00_ContentPlaceHolder1_ddlInstitute")

            # Step 3: Find the specific institute by name using normalization
            print("Step 3: Searching for a matching institute from the list...")
            found_institute_id = None
            for institute in institutes:
                cleaned_institute_name = clean_name(institute['name'])
                print(f"  - Checking '{institute['name']}' (Cleaned: {cleaned_institute_name})")
                if cleaned_institute_name == cleaned_query_name:
                    print(f"Match found for '{institute['name']}' with ID: {institute['value']}")
                    found_institute_id = institute['value']
                    break

            if not found_institute_id:
                print("Error: Institute not found on JoSAA website after iterating through all institutes.")
                return {"error": "Institute not found on JoSAA website."}

            # Step 4: Get the full seat matrix and branches for all branches at the institute
            print("Step 4: Submitting final payload to get the seat matrix.")
            final_payload = {
                "__EVENTTARGET": "ctl00$ContentPlaceHolder1$btnSubmit",
                "__EVENTARGUMENT": "",
                "__VIEWSTATE": viewstate_inst,
                "__EVENTVALIDATION": eventvalidation_inst,
                "ctl00$ContentPlaceHolder1$ddlInstType": institute_type,
                "ctl00$ContentPlaceHolder1$ddlInstitute": found_institute_id,
                "ctl00$ContentPlaceHolder1$ddlBranch": ""
            }

            response = client.post(URL, data=final_payload)
            response.raise_for_status()
            seat_matrix_data = parse_table(response.text)
            
            # Re-fetch branches from the final page response
            branches = parse_dropdown(response.text, "ctl00_ContentPlaceHolder1_ddlBranch")
            print("Successfully retrieved branches from JoSAA:", branches)

            if len(seat_matrix_data) > 1:
                headers = seat_matrix_data[0]
                seat_matrix_list = [dict(zip(headers, row)) for row in seat_matrix_data[1:]]
                print("Scraping successful. Retrieved the following seat matrix data:")
                print(json.dumps(seat_matrix_list, indent=2))
                return {"seatMatrix": seat_matrix_list, "branches": branches, "error": None}
            else:
                print("Scraping successful, but no seat matrix data found.")
                return {"seatMatrix": [], "branches": branches, "error": "No seat matrix data found."}

    except httpx.HTTPStatusError as e:
        print(f"HTTP error during scraping: {e}")
        return {"seatMatrix": [], "branches": [], "error": f"HTTP error: {e}"}
    except Exception as e:
        print(f"An error occurred during scraping: {e}")
        return {"seatMatrix": [], "branches": [], "error": f"An error occurred: {e}"}

def get_course_details_from_gemini(course_name, institute_name, seat_matrix_data):
    """
    Uses Gemini to get course details, including duration, specialization, and seat count from the seat matrix.
    """
    # Convert the seat matrix data to a JSON string for the prompt
    seat_matrix_json = json.dumps(seat_matrix_data, indent=2)

    prompt = f"""
    Analyze the provided seat matrix data for '{institute_name}' to find the total number of seats for the course '{course_name}'.
    Then, provide the duration and a concise specialization for the course.

    Here is the seat matrix data:
    {seat_matrix_json}

    Return a single JSON object with the following keys: 'duration', 'seats', and 'specialization'.
    The value for 'seats' should be the total 'Total Intake' from the seat matrix.
    The value for 'specialization' should be a concise department name (e.g., "Computer Science", "Biomedical Engineering").
    The value for 'duration' should be the typical course duration.
    Do not add any extra text, explanations, or markdown formatting outside of the JSON object.
    If a field is not available, use 'N/A' or a similar placeholder.

    Example JSON structure:
    {{
      "duration": "4 Years",
      "seats": 120,
      "specialization": "Computer Science"
    }}
    """
    try:
        response = model.generate_content(prompt)
        response_text = response.text.strip().lstrip('```json').rstrip('```').strip()
        details = json.loads(response_text)
        return details
    except Exception as e:
        print(f"Error getting course details from Gemini: {e}")
        return {
            "duration": "N/A",
            "seats": "N/A",
            "specialization": "N/A"
        }

def generate_college_data(college_name):
    """
    Generates a JSON object of college data using the Gemini API.
    """
    prompt = f"""
    Generate a comprehensive JSON object for a college named "{college_name}".
    The JSON structure must exactly match this format. Fill in realistic data for "{college_name}".

    {{
      "name": "{college_name}",
      "logo": "https://placehold.co/100x100/4c51bf/ffffff?text={college_name.split(',')[0][0:2]}",
      "location": "A city in India",
      "about": {{
        "intro": "...",
        "mission": "...",
        "infrastructure": "...",
        "details": {{
          "image": "https://placehold.co/600x400/2c3e50/ecf0f1?text=Campus+Life",
          "keyFeatures": [
            "...",
            "..."
          ]
        }},
        "founderMessage": {{
          "text": "...",
          "author": "...",
          "title": "..."
        }},
        "recognitions": [
          "...",
          "..."
        ],
        "awards": [
          "...",
          "..."
        ]
      }},
      "highlights": [
        {{
          "label": "Student Enrollment",
          "value": "...",
          "description": "...",
          "icon": "FaUserGraduate"
        }},
        {{
          "label": "Academic Programs",
          "value": "...",
          "description": "...",
          "icon": "FaLaptopCode"
        }}
      ],
      "courses": [
        {{
          "id": 1,
          "name": "...",
          "duration": "...",
          "seats": 120,
          "category": "...",
          "specialization": "...",
          "details": "...",
          "eligibility": "..."
        }}
      ],
      "admissions": {{
        "eligibility": {{
          "undergraduate": "...",
          "postgraduate": "..."
        }},
        "applicationProcess": [
          "...",
          "..."
        ],
        "entranceExams": {{
          "national": [
            {{ "name": "...", "description": "..." }}
          ],
          "state": [
            {{ "name": "...", "description": "..." }}
          ],
          "university": [
            {{ "name": "...", "description": "..." }}
          ]
        }},
        "scholarships": [
          {{ "type": "...", "description": "..." }}
        ],
        "admissionsStats": [
          {{ "year": "2024-25", "applications": 0, "accepted": 0, "acceptanceRate": "..." }}
        ]
      }},
      "placements": {{
        "averageSalary": "...",
        "highestSalary": "...",
        "topRecruiters": ["...", "..."]
      }},
      "reviews": [
        {{
          "author": "...",
          "rating": 5,
          "text": "..."
        }}
      ],
      "seatMatrix": [
        {{
          "program": "...",
          "category": "...",
          "openingRank": 0,
          "closingRank": 0,
          "round": 6
        }}
      ]
    }}
    """
    try:
        response = model.generate_content(prompt)
        json_content = response.text.strip('`').strip('json').strip()
        return json.loads(json_content)
    except Exception as e:
        print(f"Error generating content with Gemini: {e}")
        return None

@app.route('/api/college/<college_name>', methods=['GET'])
def get_college_data(college_name):
    """
    Fetches college data from Supabase, or generates it with Gemini and stores it.
    """
    try:
        response = supabase.table('colleges').select('*').eq('college_name', college_name).execute()
        if response.data:
            print(f"Found data for {college_name} in Supabase.")
            return jsonify(response.data[0]['data'])
    except Exception as e:
        print(f"Error fetching from Supabase: {e}")
        return jsonify({"error": "Database query failed"}), 500
        
    print(f"Data for {college_name} not found. Generating with Gemini and scraping JoSAA...")
    
    # 1. Generate core data from Gemini
    generated_data = generate_college_data(college_name)
    if not generated_data:
        return jsonify({"error": "Failed to generate college data"}), 500

    # 2. Scrape JoSAA for the seat matrix and branches
    scraped_data_result = scrape_josaa_seat_matrix(college_name)
    if scraped_data_result.get("error"):
        print(f"Scraping failed: {scraped_data_result['error']}")
        # Continue with only Gemini data, but log the error
        generated_data["seatMatrix"] = []
        generated_data["courses"] = []
    else:
        generated_data["seatMatrix"] = scraped_data_result["seatMatrix"]
        
        # Populate courses from scraped branches and enrich with Gemini
        courses_from_branches = []
        for i, branch in enumerate(scraped_data_result["branches"]):
            if branch['name'] == 'ALL': # Skip the 'ALL' option
                continue
            
            # Get detailed course information using Gemini
            course_details = get_course_details_from_gemini(branch['name'], generated_data['name'], scraped_data_result["seatMatrix"])
            
            courses_from_branches.append({
                "id": i + 1,
                "name": branch['name'],
                "duration": course_details.get("duration", "N/A"),
                "seats": course_details.get("seats", "N/A"),
                "category": "Bachelor of Technology (B.Tech)",
                "specialization": course_details.get("specialization", "N/A"),
                "details": "N/A",
                "eligibility": "N/A"
            })
        generated_data["courses"] = courses_from_branches

    # 3. Store the merged data in Supabase
    try:
        data_to_insert = {
            "college_name": college_name,
            "data": generated_data
        }
        supabase.table('colleges').insert(data_to_insert).execute()
        print(f"Successfully stored generated data for {college_name}.")
        return jsonify(generated_data)
    except Exception as e:
        print(f"Error storing data in Supabase: {e}")
        return jsonify({"error": "Failed to store generated data"}), 500

if __name__ == '__main__':
    app.run(debug=True)