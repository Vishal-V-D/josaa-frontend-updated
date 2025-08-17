# TNEA College Info Portal

A React-based web application for exploring TNEA college information. This portal fetches and displays detailed data about colleges and their courses, including seat matrix, admissions, and placements, using a Python backend powered by the Gemini AI API and a Supabase database.

## Features

- **Dynamic College Data:** Fetches and displays comprehensive college information. If the data isn't in the database, the backend uses the Gemini AI API to generate it.  
- **Interactive UI:** A clean, modern user interface built with React and Tailwind CSS.  
- **Tabbed Navigation:** Easily switch between different sections of a college's profile (About, Courses, Admissions, etc.).  
- **Courses Section:** Lists all courses offered, categorized for easy navigation.  
- **Seat Matrix Modal:** Displays the seat distribution for each course in a convenient pop-up modal.  
- **Responsive Design:** The layout adapts to various screen sizes, from desktop to mobile.  

## Technologies Used

- **Frontend:** React, Tailwind CSS, Lucide-React, React-Icons  
- **Backend:** Flask (Python), Flask-CORS  
- **Database:** Supabase  
- **AI:** Google Gemini Pro API  

## Getting Started

To run this project, you need to set up both the frontend and backend.

### Prerequisites

- Node.js and npm (for the frontend)  
- Python 3.x and pip (for the backend)  
- A Supabase account with a `tneacolleges` table configured  
- A Google Gemini API Key  

### 1. Backend Setup

1. Navigate to the backend directory.  
2. Install the required Python packages:

```bash
pip install -r requirements.txt
Set up your environment variables. Create a .env file with the following:
```
ini
Copy
Edit
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_anon_key
GEMINI_API_KEY=your_gemini_api_key
Run the Flask server:

bash
Copy
Edit
flask run
The backend will run on http://localhost:5000.

2. Frontend Setup
Navigate to the frontend directory.

Install the npm packages:

bash
Copy
Edit
npm install
Start the React development server:

bash
Copy
Edit
npm start
The frontend will run on http://localhost:3000.

Folder Structure
bash
Copy
Edit
```bash
.
├── backend/
│   ├── tnea.py           # Flask backend with Supabase and Gemini integration
│   └── requirements.txt  # Python dependencies
├── src/
│   ├── components/
│   │   └── TneaLayout.tsx  # Main React component with all sections
│   └── App.js            # Main application file
├── package.json          # Frontend dependencies
├── tailwind.config.js    # Tailwind CSS configuration
└── README.md
```
Contribution
Feel free to contribute by opening issues or submitting pull requests.

License
This project is licensed under the MIT License.
