# backend/app.py
from flask import Flask, request, jsonify
import httpx
from selectolax.parser import HTMLParser
from flask_cors import CORS
import os
import json
import google.generativeai as genai
from bs4 import BeautifulSoup

app = Flask(__name__)
CORS(app)

URL = "https://josaa.admissions.nic.in/applicant/seatmatrix/seatmatrixinfo.aspx"

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36",
    "Referer": URL
}

client = httpx.Client(headers=HEADERS)

GEMINI_API_KEY = "AIzaSyDTCgOkF3YwiLbdjy9x_eTmWNe3aVujAO4"

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)
else:
    print("WARNING: GEMINI_API_KEY not set in environment variables. Detailed info endpoints will not work.")
    print("Please set the GEMINI_API_KEY environment variable or hardcode it (not recommended for production).")

def get_viewstate(response_text):
    """
    Parses the __VIEWSTATE and __EVENTVALIDATION from the HTML response.
    """
    html = HTMLParser(response_text)
    viewstate_elem = html.css_first("input#__VIEWSTATE")
    viewstate = viewstate_elem.attributes.get('value', '') if viewstate_elem else ''
    eventvalidation_elem = html.css_first("input#__EVENTVALIDATION")
    eventvalidation = eventvalidation_elem.attributes.get('value', '') if eventvalidation_elem else ''
    return viewstate, eventvalidation

def parse_dropdown(response_text, select_id):
    """
    Parses a dropdown list from the HTML response.
    """
    html = HTMLParser(response_text)
    options = html.css(f"select#{select_id} > option")
    parsed_options = []
    for opt in options:
        if opt.attributes.get('value', ''):
            parsed_options.append({"value": opt.attributes.get('value', ''), "name": opt.text(strip=True)})
    return parsed_options

def parse_table(response_text):
    """
    Parses JoSAA seat matrix table, handling rowspan & colspan accurately.
    Returns a 2D list of rows.
    """
    soup = BeautifulSoup(response_text, 'html.parser')
    table = soup.find('table', {'id': 'GridView1'})

    if not table:
        print("parse_table: Table with id 'GridView1' not found.")
        return []

    grid = []
    row_spans = {}  # Keeps track of rowspan cells for each column index

    for row in table.find_all('tr'):
        current_row = []
        col_index = 0

        # Fill cells from previous row's rowspan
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

            # Skip columns that are part of a rowspan from a previous row
            while col_index in row_spans and col_index < 100:  # Add a safety break
                current_row.append("") # Placeholder for skipped cell
                col_index += 1

            for _ in range(colspan):
                current_row.append(text)
                if rowspan > 1:
                    row_spans[col_index] = {'text': text, 'rows_left': rowspan - 1}
                col_index += 1
        
        # Adjust for any remaining rowspan cells at the end of the row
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

@app.route("/api/get-initial-data", methods=['GET'])
def get_initial_data():
    try:
        response = client.get(URL)
        response.raise_for_status()
        viewstate, eventvalidation = get_viewstate(response.text)
        inst_types = parse_dropdown(response.text, "ctl00_ContentPlaceHolder1_ddlInstType")
        print(f"Initial data fetched: {len(inst_types)} institute types.")
        return jsonify({
            "viewstate": viewstate,
            "eventvalidation": eventvalidation,
            "inst_types": inst_types
        })
    except httpx.HTTPStatusError as e:
        print(f"HTTP error on initial data fetch: {e}")
        return jsonify({"error": f"HTTP error: {e}"}), 500
    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({"error": f"An error occurred: {e}"}), 500

@app.route("/api/get-institutes", methods=['POST'])
def get_institutes():
    data = request.json
    payload = {
        "__EVENTTARGET": "ctl00$ContentPlaceHolder1$ddlInstType",
        "__EVENTARGUMENT": "",
        "__VIEWSTATE": data.get('viewstate', ''),
        "__EVENTVALIDATION": data.get('eventvalidation', ''),
        "ctl00$ContentPlaceHolder1$ddlInstType": data.get('inst_type', ''),
        "ctl00$ContentPlaceHolder1$ddlInstitute": "",
        "ctl00$ContentPlaceHolder1$ddlBranch": ""
    }
    try:
        response = client.post(URL, data=payload)
        response.raise_for_status()
        viewstate, eventvalidation = get_viewstate(response.text)
        institutes = parse_dropdown(response.text, "ctl00_ContentPlaceHolder1_ddlInstitute")
        return jsonify({
            "viewstate": viewstate,
            "eventvalidation": eventvalidation,
            "institutes": institutes
        })
    except httpx.HTTPStatusError as e:
        print(f"HTTP error on get-institutes: {e}")
        return jsonify({"error": f"HTTP error: {e}"}), 500
    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({"error": f"An error occurred: {e}"}), 500

@app.route("/api/get-branches", methods=['POST'])
def get_branches():
    data = request.json
    payload = {
        "__EVENTTARGET": "ctl00$ContentPlaceHolder1$ddlInstitute",
        "__EVENTARGUMENT": "",
        "__VIEWSTATE": data.get('viewstate', ''),
        "__EVENTVALIDATION": data.get('eventvalidation', ''),
        "ctl00$ContentPlaceHolder1$ddlInstType": data.get('inst_type', ''),
        "ctl00$ContentPlaceHolder1$ddlInstitute": data.get('institute', ''),
        "ctl00$ContentPlaceHolder1$ddlBranch": ""
    }
    try:
        response = client.post(URL, data=payload)
        response.raise_for_status()
        viewstate, eventvalidation = get_viewstate(response.text)
        branches = parse_dropdown(response.text, "ctl00_ContentPlaceHolder1_ddlBranch")
        return jsonify({
            "viewstate": viewstate,
            "eventvalidation": eventvalidation,
            "branches": branches
        })
    except httpx.HTTPStatusError as e:
        print(f"HTTP error on get-branches: {e}")
        return jsonify({"error": f"HTTP error: {e}"}), 500
    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({"error": f"An error occurred: {e}"}), 500

@app.route("/api/get-seat-matrix", methods=['POST'])
def get_seat_matrix():
    data = request.json
    print(f"get_seat_matrix: Received data from frontend: {data}")

    inst_type = data.get('inst_type', '')
    institute_id = data.get('institute', '')
    branch_id = data.get('branch', '')

    try:
        temp_payload = {
            "__EVENTTARGET": "ctl00$ContentPlaceHolder1$ddlInstitute",
            "__EVENTARGUMENT": "",
            "__VIEWSTATE": data.get('viewstate', ''),
            "__EVENTVALIDATION": data.get('eventvalidation', ''),
            "ctl00$ContentPlaceHolder1$ddlInstType": inst_type,
            "ctl00$ContentPlaceHolder1$ddlInstitute": institute_id,
            "ctl00$ContentPlaceHolder1$ddlBranch": ""
        }
        temp_response = client.post(URL, data=temp_payload)
        temp_response.raise_for_status()
        new_viewstate, new_eventvalidation = get_viewstate(temp_response.text)

    except httpx.HTTPStatusError as e:
        print(f"HTTP error during intermediate viewstate refresh: {e}")
        return jsonify({"error": f"HTTP error during viewstate refresh: {e}"}), 500
    except Exception as e:
        print(f"An error occurred during intermediate viewstate refresh: {e}")
        return jsonify({"error": f"An error occurred during viewstate refresh: {e}"}), 500

    final_payload = {
        "__EVENTTARGET": "ctl00$ContentPlaceHolder1$btnSubmit",
        "__EVENTARGUMENT": "",
        "__VIEWSTATE": new_viewstate,
        "__EVENTVALIDATION": new_eventvalidation,
        "ctl00$ContentPlaceHolder1$ddlInstType": inst_type,
        "ctl00$ContentPlaceHolder1$ddlInstitute": institute_id,
        "ctl00$ContentPlaceHolder1$ddlBranch": branch_id
    }
    try:
        response = client.post(URL, data=final_payload)
        response.raise_for_status()
        seat_matrix = parse_table(response.text)

        if seat_matrix:
            headers = seat_matrix[0]
            col_widths = [max(len(str(item)) for item in col) for col in zip(*seat_matrix)]
            
            header_line = " | ".join(f"{headers[i]:<{col_widths[i]}}" for i in range(len(headers)))
            print(f"--- Seat Matrix for {institute_id} - {branch_id} ---")
            print(header_line)
            print('-' * len(header_line))

            for row in seat_matrix[1:]:
                row_line = " | ".join(f"{row[i]:<{col_widths[i]}}" for i in range(len(row)))
                print(row_line)
            print("-" * len(header_line))

        if not seat_matrix or len(seat_matrix) <= 1:
            print("get_seat_matrix: WARNING - No seat matrix data found or only header. Raw response text from JoSAA:")
            print(response.text)
            return jsonify({"seat_matrix": [], "error": "No seat matrix data found for the selected options. This might indicate an invalid combination or no data available."}), 200

        return jsonify({"seat_matrix": seat_matrix})

    except httpx.HTTPStatusError as e:
        print(f"HTTP error on get-seat-matrix: {e}")
        return jsonify({"error": f"HTTP error: {e}"}), 500
    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({"error": f"An error occurred: {e}"}), 500

@app.route("/api/get-institute-details", methods=['GET'])
def get_institute_details():
    institute_name = request.args.get('institute_name')
    if not institute_name:
        return jsonify({"error": "Institute name is required"}), 400

    if not GEMINI_API_KEY:
        return jsonify({"error": "Gemini API key not configured on the backend."}), 500

    try:
        model = genai.GenerativeModel('gemini-2.0-flash')
        prompt = f"""
        Provide comprehensive details about {institute_name}, including:
        - Name
        - Founding Year
        - Overview/About (Brief Summary)
        - Notable Achievements (Top 5-10)
        - Centers of Excellence (if any)
        - List of Facilities (Infrastructure, Labs, Hostels, Library, etc.)
        - Key Departments or Branches
        - Research Labs or Innovation Labs (if any)
        - Industry Collaborations or MOUs
        - Backlinks (5-10 important reference URLs, can include official site, Wikipedia, news articles, etc.)
        Format the response strictly as JSON with keys: 'name', 'founded_year', 'overview', 'achievements' (list), 'centers_of_excellence' (list), 'facilities' (list), 'departments' (list), 'research_labs' (list), 'industry_collaborations' (list), 'backlinks' (list).
        If specific data is unavailable, use 'N/A' or an empty list.
        """

        response = model.generate_content(prompt)

        try:
            response_text = response.text.strip()
            if response_text.startswith("```json") and response_text.endswith("```"):
                response_text = response_text[7:-3].strip()
            details = json.loads(response_text)
        except json.JSONDecodeError:
            print(f"Gemini response was not valid JSON for institute details: {response.text}")
            details = {
                "name": institute_name,
                "founded_year": "N/A",
                "overview": f"Could not parse detailed information for {institute_name}. Raw response: {response.text}",
                "achievements": [],
                "centers_of_excellence": [],
                "facilities": [],
                "departments": [],
                "research_labs": [],
                "industry_collaborations": [],
                "backlinks": []
            }
        print(f"get_institute_details: Fetched details for {institute_name}: {details}")
        return jsonify(details)

    except Exception as e:
        print(f"Error fetching institute details with Gemini API: {e}")
        return jsonify({"error": f"Failed to get institute details: {e}"}), 500

@app.route("/api/get-course-details", methods=['GET'])
def get_course_details():
    institute_name = request.args.get('institute_name')
    branch_name = request.args.get('branch_name')

    if not institute_name or not branch_name:
        return jsonify({"error": "Institute name and branch name are required"}), 400

    if not GEMINI_API_KEY:
        return jsonify({"error": "Gemini API key not configured on the backend."}), 500

    try:
        model = genai.GenerativeModel('gemini-2.0-flash')
        prompt = f"Provide detailed information about the {branch_name} program at {institute_name}, including its typical curriculum, career prospects, and unique features. Focus on key facts and summarize concisely. Format as JSON with fields: 'course_name', 'institute_name', 'curriculum_overview', 'career_prospects', 'unique_features', and 'source_url' (if available, provide an official one). If a specific field cannot be found, use 'N/A' or an empty list."
        
        response = model.generate_content(prompt)

        try:
            response_text = response.text.strip()
            if response_text.startswith("```json") and response_text.endswith("```"):
                response_text = response_text[7:-3].strip()
            details = json.loads(response_text)
        except json.JSONDecodeError:
            print(f"Gemini response was not valid JSON for course details: {response.text}")
            details = {
                "course_name": branch_name,
                "institute_name": institute_name,
                "curriculum_overview": f"Could not parse detailed information for {branch_name} at {institute_name}. Raw response: {response.text}",
                "career_prospects": "N/A",
                "unique_features": "N/A",
                "source_url": ""
            }

        return jsonify(details)

    except Exception as e:
        print(f"Error fetching course details with Gemini API: {e}")
        return jsonify({"error": f"Failed to get course details: {e}"}), 500

if __name__ == "__main__":
    app.run(debug=True, port=5000)