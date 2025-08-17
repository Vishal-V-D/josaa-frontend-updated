from flask import Flask, request, jsonify
from flask_cors import CORS
import os
from supabase import create_client, Client
import google.generativeai as genai
import json
import re

app = Flask(__name__)
CORS(app)  # Enable CORS

# Supabase and Gemini Configuration
SUPABASE_URL = "https://drdxhvqstjlxguyqpetq.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRyZHhodnFzdGpseGd1eXFwZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQyOTI0NTksImV4cCI6MjA2OTg2ODQ1OX0.xd8YlNV8qV58-n1BG5jvcMGmtkH5dWUh92xzKR4JAnI"
GEMINI_API_KEY = "AIzaSyB4wZ7nYvgUtDmpAS4PFD5h07l8q7Z6QSQ"

# Check if environment variables are loaded
if not SUPABASE_URL or not SUPABASE_KEY or not GEMINI_API_KEY:
    raise ValueError("Environment variables SUPABASE_URL, SUPABASE_KEY, and GEMINI_API_KEY must be set.")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-2.0-flash')

COLLEGE_DATA_STRUCTURE = {
    "name": "string",
    "location": "string",
    "about": {
        "name": "string",
        "intro": "string (A detailed, 2-3 paragraph introduction to the college)",
        "mission": "string (A concise mission statement)",
        "vision": "string (A forward-looking vision statement)",
        "infrastructure": "string (Detailed description of the campus, facilities, and academic infrastructure)",
        "details": {
            "keyFeatures": ["string", "string", "string", "string", "string"]
        },
        "founderMessage": {
            "text": "string (A profound quote or message from the founder)",
            "author": "string",
            "title": "string"
        },
        "recognitions": ["string", "string", "string", "string"],
        "awards": ["string", "string", "string", "string"]
    },
    "highlights": [
        {
            "label": "string",
            "value": "string",
            "description": "string",
            "icon": "string (e.g., FaUserGraduate, FaLaptopCode, FaBuilding)"
        }
    ],
    "courses": [
        {
            "id": "number",
            "name": "string (e.g., B.E. in Computer Science and Engineering)",
            "specialization": "string (e.g., CSE)",
            "duration": "string",
            "seats": "string",
            "details": "string (2-3 sentences about the course content and career prospects)",
            "seat_matrix": [
                {
                    "category": "string (e.g., OPEN, OBC-NCL, SC, ST, GEN-EWS)",
                    "seats": "number"
                }
            ]
        }
    ],
    "admissions": {
        "eligibility": {
            "undergraduate": "string",
            "postgraduate": "string"
        },
        "applicationProcess": ["string"],
        "entranceExams": {
            "national": [
                {
                    "name": "string",
                    "description": "string"
                }
            ],
            "state": [
                {
                    "name": "string",
                    "description": "string"
                }
            ],
            "university": [
                {
                    "name": "string",
                    "description": "string"
                }
            ]
        },
        "scholarships": [
            {
                "type": "string",
                "description": "string"
            }
        ],
        "admissionsStats": [
            {
                "year": "number",
                "accepted": "number",
                "acceptanceRate": "string"
            }
        ]
    },
    "placements": {
        "averageSalary": "string",
        "highestSalary": "string",
        "topRecruiters": ["string", "string", "string"]
    },
    "seatMatrix": [
        {
            "Program Name": "string",
            "OPEN": "number",
            "OBC-NCL": "number",
            "SC": "number",
            "ST": "number",
            "GEN-EWS": "number",
            "Total (includes Female Supernumerary)": "number"
        }
    ],
    "reviews": [
        {
            "text": "string (A detailed student review)",
            "author": "string (e.g., 'B.E. CSE Student')",
            "rating": "number (1-5)"
        }
    ]
}

def generate_college_info(college_name: str) -> dict:
    """Generates detailed college information using Gemini."""
    prompt = f"""
    You are an expert content generator for an educational platform. Your task is to generate a complete, well-structured JSON object containing detailed information for a college named '{college_name}'.
    The information must be accurate, comprehensive, and tailored to students looking for college details.

    The JSON object must strictly follow this structure:
    {json.dumps(COLLEGE_DATA_STRUCTURE, indent=2)}

    Please ensure:
    1.  The `about` section includes a distinct `intro` (2-3 paragraphs), a `mission`, and a new `vision` statement.
    2.  The `courses` array contains detailed information about all available original different B.E./B.Tech courses or any other courses accurate, each with a unique `id`, `name`, `specialization`, `duration`, and a brief `details` paragraph.
    3.  Each course object must have its own `seat_matrix` array with a breakdown of seat distribution by category (e.g., OPEN, OBC-NCL, SC, ST, GEN-EWS). The sum of seats should equal the `seats` property in the parent course object.
    4.  The `reviews` array must contain at least 5 detailed student reviews, each with a `text` string, `author`, and a numerical `rating` from 1 to 5.
    5.  The `seatMatrix` at the top level should provide a comprehensive breakdown of seats for all courses, including a `Total` column. This is separate from the per-course seat matrix.
    6.  All other fields (`highlights`, `admissions`, `placements`) should be filled with realistic, detailed information.

    Generate only the JSON object, with no extra text or markdown outside of the JSON block.
    """
    response = model.generate_content(prompt)
    try:
        # The API sometimes returns markdown. We need to parse it.
        # This regex looks for a block of JSON between triple backticks.
        json_match = re.search(r"```json\n({.*})\n```", response.text, re.DOTALL)
        if json_match:
            json_content = json_match.group(1)
            # The API might occasionally return trailing commas or comments.
            # We can try to handle them if the standard parser fails.
            return json.loads(json_content)
        else:
            return json.loads(response.text) # Fallback if no markdown block is found
    except json.JSONDecodeError as e:
        print(f"JSON decode error: {e}")
        print(f"Failed to parse JSON from response: {response.text}")
        return None
    except Exception as e:
        print(f"An unexpected error occurred: {e}")
        return None

@app.route('/api/college', methods=['POST'])
def get_college_data():
    data = request.get_json()
    college_name = data.get("collegeName")

    if not college_name:
        return jsonify({"error": "College name is required"}), 400

    try:
        # Check Supabase
        response = supabase.from_("tneacolleges").select("data").eq("college_name", college_name).execute()

        if response.data:
            print(f"Data for {college_name} found in Supabase.")
            return jsonify(response.data[0]["data"]), 200

        print(f"Data for {college_name} not found. Generating with Gemini...")
        generated_data = generate_college_info(college_name)

        if generated_data:
            # Unique college_code (slug)
            college_code = college_name.lower().replace(" ", "-").replace("'", "")
            
            insert_data = {
                "college_code": college_code,
                "college_name": college_name,
                "data": generated_data
            }

            # Use upsert instead of insert (avoids duplicate key error)
            supabase.from_("tneacolleges").upsert(insert_data, on_conflict="college_code").execute()

            print(f"Stored/Updated data for {college_name} in Supabase.")
            return jsonify(generated_data), 200
        else:
            return jsonify({"error": "Failed to generate college data"}), 500

    except Exception as e:
        print(f"Exception during data fetching/generation: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)