import os
import json
from flask import Flask, jsonify, request
from flask_cors import CORS
import google.generativeai as genai
from supabase import create_client, Client
from dotenv import load_dotenv

# --- Configuration & Setup ---
load_dotenv()

# Load API keys from environment variables
SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

# Check if environment variables are set
if not all([SUPABASE_URL, SUPABASE_KEY, GEMINI_API_KEY]):
    raise ValueError("Environment variables for Supabase and Gemini are not set. Please check your .env file.")

# Initialize Supabase and Gemini clients
supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)
genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel('gemini-2.0-flash')

app = Flask(__name__)
CORS(app) # Enable CORS for frontend communication

# Define a more detailed JSON schema for Gemini and the frontend
# Define a more detailed JSON schema for Gemini and the frontend
SCHEMA_PROMPT = """
{
  "mainTitle": "JEE Mains 2025: Exam Dates, Application, Syllabus & More",
  "seatCount": "150k+",
  "applyLink": "https://jeemain.nta.nic.in/",
  "links": [
    { "title": "Official Website", "url": "https://jeemain.nta.nic.in/" },
    { "title": "Syllabus", "url": "https://jeemain.nta.nic.in/syllabus/" },
    { "title": "Previous Year Questions", "url": "https://nta.ac.in/Downloads" },
    { "title": "Important Dates", "url": "https://jeemain.nta.nic.in/important-dates/" }
  ],
  "data": {
    "Overview": {
      "about": {
        "title": "About the Exam",
        "content": [
          { "type": "paragraph", "text": "Multi-paragraph accurate overview of the exam purpose, authority, frequency, and significance." }
        ]
      },
      "structure": {
        "title": "Exam Structure",
        "content": [
          { "type": "paragraph", "text": "Comprehensive explanation of papers, mode, and structure." },
          { "type": "points", "list": [
            "<b>Total Papers:</b> Paper 1 (B.E./B.Tech), Paper 2A (B.Arch), Paper 2B (B.Planning).",
            "<b>Subjects:</b> Physics, Chemistry, Mathematics (for Paper 1); Mathematics, Aptitude, Drawing (for Paper 2A); Mathematics, Aptitude, Planning (for Paper 2B).",
            "<b>Question Types:</b> MCQs, Numerical Answer Type Questions.",
            "<b>Marking Scheme:</b> +4 for correct, −1 for incorrect (MCQs).",
            "<b>Duration:</b> 3 hours; extra for PwD candidates."
          ]}
        ]
      },
      "syllabus": {
        "title": "Syllabus & Coverage",
        "content": [
          { "type": "paragraph", "text": "Covers NCERT Class 11 & 12 syllabus; check official NTA site for latest updates." },
          { "type": "points", "list": [
            "<b>Physics:</b> Mechanics, Thermodynamics, Optics, Modern Physics, Electrodynamics.",
            "<b>Chemistry:</b> Physical, Inorganic & Organic – including kinetics, periodic properties, reactions.",
            "<b>Mathematics:</b> Algebra, Calculus, Coordinate Geometry, Probability, Trigonometry.",
            "<b>Architecture/Planning:</b> Drawing, Aptitude, Planning concepts."
          ]}
        ]
      }
    },
    "Registration": {
      "prerequisites": {
        "title": "Pre-Requisites",
        "content": [
          { "type": "points", "list": [
            "<b>Educational:</b> Class 12 with PCM/PCB as required.",
            "<b>Year of Passing:</b> Passed in 2023/2024 or appearing in 2025.",
            "<b>Age:</b> No age limit, but institutes may have internal limits.",
            "<b>Category:</b> Relaxation for SC/ST/OBC/PwD as per rules."
          ]}
        ]
      },
      "dates": {
        "title": "Important Dates",
        "content": [
          { "type": "points", "list": [
            "<b>Application Start:</b> November 2024",
            "<b>Application End:</b> December 2024",
            "<b>Correction Window:</b> January 2025",
            "<b>Admit Card:</b> February 2025",
            "<b>Exam Date:</b> March 2025",
            "<b>Result Declaration:</b> April 2025"
          ]}
        ]
      }
    },
    "Exam Day": {
      "guidelines": {
        "title": "Admit Card & Items",
        "content": [
          { "type": "points", "list": [
            "<b>Mandatory:</b> Admit card, valid photo ID.",
            "<b>Allowed:</b> Blue/black pen, transparent water bottle.",
            "<b>Prohibited:</b> Calculator, mobile, smartwatch, paper notes.",
            "<b>Reporting:</b> Reach at least 1 hour before exam time."
          ]}
        ]
      }
    },
    "Resources": {
      "guides": {
        "title": "Mock Tests & Guides",
        "content": [
          { "type": "paragraph", "text": "Use official NTA mock tests, PYQs, NCERT books, and reputed coaching material." },
          { "type": "points", "list": [
            "NTA Mock Tests portal",
            "NCERT Physics, Chemistry, Mathematics",
            "Arihant, Cengage practice guides",
            "Online platforms (Unacademy, BYJU’s, Vedantu)"
          ]}
        ]
      }
    },
    "Results": {
      "declaration": {
        "title": "Result Declaration",
        "content": [
          { "type": "paragraph", "text": "Results published online at jeemain.nta.nic.in with percentile, NTA score, and AIR." }
        ]
      }
    },
    "Opportunities": {
      "careerPaths": {
        "title": "Career Paths",
        "content": [
          { "type": "paragraph", "text": "Admission to IITs (via JEE Advanced), NITs, IIITs, and top private colleges. High ranks open doors to scholarships and internships." }
        ]
      }
    },
    "Support": {
      "officialWebsite": {
        "title": "Official Website",
        "content": [
          { "type": "points", "list": [
            "<b>Website:</b> https://jeemain.nta.nic.in/",
            "<b>Helpline:</b> +91-11-40759000",
            "<b>Email:</b> jeemain@nta.ac.in"
          ]}
        ]
      }
    }
  }
}
"""


@app.route('/api/exam/<path:exam_name>', methods=['GET'])
def get_exam_details(exam_name):
    """
    API endpoint to retrieve detailed information for a specific exam.
    It checks Supabase first, then uses Gemini if data is not found.
    """
    try:
        # 1. Search for data in Supabase
        response = supabase.from_('exams').select('*').eq('name', exam_name).limit(1).execute()
        
        exam_data = response.data
        if exam_data:
            # Data found in Supabase, return it directly
            print(f"Data for {exam_name} found in Supabase.")
            return jsonify(exam_data[0]['details'])
        
        # 2. Data not found, generate using Gemini
        print(f"Data for {exam_name} not found in Supabase. Generating with Gemini...")
        
        prompt = f"""
        Generate a comprehensive and accurate JSON object with detailed information about the '{exam_name}' exam. The structure of the JSON object must exactly follow this schema:
        
        {SCHEMA_PROMPT}
        
        Fill in all the content fields based on the actual details of the '{exam_name}' exam. Ensure the response contains only the JSON object, nothing else.
        """
        
        gemini_response = model.generate_content(prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        
        # Parse the JSON response from Gemini
        generated_data = json.loads(gemini_response.text)

        # 3. Store the new data in Supabase
        print(f"Successfully generated data for {exam_name}. Storing in Supabase.")
        supabase.from_('exams').insert({
            "name": exam_name,
            "details": generated_data
        }).execute()

        # 4. Return the generated data to the frontend
        return jsonify(generated_data)

    except Exception as e:
        print(f"An error occurred: {e}")
        return jsonify({"error": "Failed to retrieve or generate exam details."}), 500

if __name__ == '__main__':
    app.run(debug=True)

    