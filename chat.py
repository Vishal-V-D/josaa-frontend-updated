# flask_server.py
from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import json
import time
import re

app = Flask(__name__)
CORS(app)

# !!! IMPORTANT: Replace with your actual Gemini API key !!!
API_KEY = "AIzaSyDTCgOkF3YwiLbdjy9x_eTmWNe3aVujAO4"
API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent"

def get_gemini_response_with_retry(payload, max_retries=5):
    if not API_KEY:
        raise ValueError("API_KEY is not set. Please set it in the flask_server.py file.")

    headers = {
        'Content-Type': 'application/json',
        'x-goog-api-key': API_KEY
    }

    for i in range(max_retries):
        try:
            response = requests.post(API_URL, headers=headers, json=payload)
            response.raise_for_status()
            return response.json()
        except requests.exceptions.HTTPError as e:
            if e.response is not None and e.response.status_code == 429 and i < max_retries - 1:
                sleep_time = 2 ** i
                time.sleep(sleep_time)
                continue
            else:
                raise
    return None

@app.route('/api/generate_content', methods=['POST'])
def generate_content():
    try:
        data = request.json
        user_query = data.get('query', '')

        if not user_query:
            return jsonify({"error": "No query provided"}), 400

        prompt = (
            f"You are an API responding only with JSON.\n"
            f"Generate a multi-section dashboard response to the query: '{user_query}'.\n"
            f"The response must contain at least five sections, and each section should represent a different data format like a table, a list of bullet points, a text summary, or a graph.\n"
            f"Each section must have exactly five keys: 'title', 'brief', 'dataType', 'content', and an optional 'gridSize'.\n"
            f"The 'dataType' key should be one of 'text', 'table', 'points', or 'graph'.\n"
            f"For 'table' dataType, the 'content' value must be a JSON array of objects where each object is a row.\n"
            f"For 'points' dataType, the 'content' value must be a JSON array of strings.\n"
            f"For 'text' dataType, the 'content' value must be a simple string.\n"
            f"For 'graph' dataType, the 'content' must be a JSON object with 'labels' (array of strings) and 'datasets' (array of objects with 'label' and 'data'). The 'gridSize' for 'graph' should be 'col-span-2'.\n"
            f"Use 'col-span-2' for larger cards like tables and graphs, and leave 'gridSize' empty for smaller cards.\n"
            f"Respond ONLY with a valid JSON array of objects in this format:\n"
            f"[{{'title': '...', 'brief': '...', 'dataType': '...', 'content': '...', 'gridSize': '...'}}, ...]"
        )

        payload = {
            "contents": [{"parts": [{"text": prompt}]}],
            "generationConfig": {
                "temperature": 0.3,
                "maxOutputTokens": 1024
            }
        }

        response_json = get_gemini_response_with_retry(payload)

        if response_json and 'candidates' in response_json:
            raw_text = response_json['candidates'][0]['content']['parts'][0]['text'].strip()

            match = re.search(r"\[\s*\{.*\}\s*\]", raw_text, re.DOTALL)
            if match:
                json_str = match.group(0)
            else:
                json_str = raw_text

            try:
                structured_response = json.loads(json_str)
            except json.JSONDecodeError:
                return jsonify({"error": "Gemini did not return valid JSON", "raw": raw_text}), 500

            return jsonify({"sections": structured_response})

        return jsonify({"error": "No valid response from Gemini", "api_response": response_json}), 500

    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True)