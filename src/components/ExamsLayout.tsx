import React, { useState,useLayoutEffect } from 'react';

// New Exams Page component with MECE classification.
const ExamsLayout: React.FC = () => {
  // State to manage the active tab
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []); 
  const [activeTab, setActiveTab] = useState('Overview');

  // A helper function to render content based on the active tab
  const renderContent = () => {
    switch (activeTab) {
      case 'Overview':
        return (
          <>
            {/* 1. Exam Overview Section */}
            <section id="exam-overview" className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">📝 1. Exam Overview</h2>
              <div className="p-4 bg-secondary rounded-lg mb-4">
                <h3 className="text-lg font-semibold text-secondary-foreground">About the Exam</h3>
                <p className="text-muted-foreground mt-2">
                  JEE Main is a national-level competitive exam conducted by the National Testing Agency (NTA) for admission to various undergraduate engineering, architecture, and planning programs in India. It is a computer-based test (CBT) held twice a year.
                </p>
              </div>
              <div className="p-4 bg-secondary rounded-lg mb-4">
                <h3 className="text-lg font-semibold text-secondary-foreground">Exam Structure</h3>
                <p className="text-muted-foreground mt-2">
                  The exam is divided into two papers: Paper 1 for B.E./B.Tech and Paper 2 for B.Arch/B.Planning. Paper 1 consists of three sections: Physics, Chemistry, and Mathematics. The exam has multiple-choice questions (MCQs) and numerical value questions with a specific marking scheme.
                </p>
              </div>
              <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold text-secondary-foreground">Syllabus & Coverage</h3>
                <p className="text-muted-foreground mt-2">
                  The syllabus covers subjects from Class 11 and 12, including Physics, Chemistry, and Mathematics. A detailed, downloadable PDF of the syllabus is available on the official NTA website.
                </p>
              </div>
            </section>
          </>
        );
      case 'Registration':
        return (
          <>
            {/* 2. Registration & Eligibility Section */}
            <section id="registration" className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">2. Registration & Eligibility</h2>
              <div className="p-4 bg-secondary rounded-lg mb-4">
                <h3 className="text-lg font-semibold text-secondary-foreground">Pre-Requisites</h3>
                <p className="text-muted-foreground mt-2">
                  Candidates must have passed or be appearing in the Class 12th or equivalent examination. There is no age limit for appearing in JEE Main. Nationality requirements are as per NTA guidelines.
                </p>
              </div>
              <div className="p-4 bg-secondary rounded-lg mb-4">
                <h3 className="text-lg font-semibold text-secondary-foreground">Important Dates</h3>
                <p className="text-muted-foreground mt-2">
                  Application open/close, admit card release, exam date, and result date will be announced officially.
                </p>
              </div>
            </section>
          </>
        );
      case 'Exam Day':
        return (
          <>
            {/* 3. Exam Day Guidelines Section */}
            <section id="exam-day" className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">3. Exam Day Guidelines</h2>
              <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold text-secondary-foreground">Admit Card & Items</h3>
                <p className="text-muted-foreground mt-2">
                  A valid admit card is mandatory, along with a valid photo ID. Candidates should follow guidelines on allowed and prohibited items (e.g., no electronic devices).
                </p>
              </div>
            </section>
          </>
        );
      case 'Resources':
        return (
          <>
            {/* 4. Preparation Resources Section */}
            <section id="prep-resources" className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">4. Preparation Resources</h2>
              <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold text-secondary-foreground">Mock Tests & Guides</h3>
                <p className="text-muted-foreground mt-2">
                  Access mock tests, past year's question papers (PYQs), and official study materials from NTA to prepare effectively.
                </p>
              </div>
            </section>
          </>
        );
      case 'Results':
        return (
          <>
            {/* 5. Results & Analysis Section */}
            <section id="results" className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">5. Results & Analysis</h2>
              <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold text-secondary-foreground">Result Declaration</h3>
                <p className="text-muted-foreground mt-2">
                  Results will be declared on the official NTA website. The result includes the NTA score (percentile) and all-India rank.
                </p>
              </div>
            </section>
          </>
        );
      case 'Opportunities':
        return (
          <>
            {/* 6. Opportunities & Acceptance Section */}
            <section id="opportunities" className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">6. Opportunities & Acceptance</h2>
              <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold text-secondary-foreground">Career Paths</h3>
                <p className="text-muted-foreground mt-2">
                  Passing the exam opens doors to admission in prestigious engineering colleges like NITs, IIITs, and other GFTIs. It is also the qualifying exam for JEE Advanced.
                </p>
              </div>
            </section>
          </>
        );
      case 'Support':
        return (
          <>
            {/* 7. Official References & Support Section */}
            <section id="references" className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-4">7. Official References & Support</h2>
              <div className="p-4 bg-secondary rounded-lg">
                <h3 className="text-lg font-semibold text-secondary-foreground">Official Website</h3>
                <p className="text-muted-foreground mt-2">
                  For all official notifications and updates, refer to the NTA's official JEE Main website.
                </p>
              </div>
            </section>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-background min-h-screen ">
      <div className="container mx-auto px-4 py-8 max-w-full sm:max-w-[90%] md:max-w-[80%] lg:max-w-[90%]">
        {/* Breadcrumbs and Exam Title Section */}
       <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-900 rounded-t-xl p-8 shadow-lg">
  <div className="mb-8">
    <p className="text-sm text-muted-foreground mb-2">Home &gt; JEE Mains</p>
    <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
      <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground leading-tight text-center sm:text-left">
        JEE Mains 2025: Exam Dates, Application, Syllabus & More
      </h1>
      <div className="relative">
        {/* This could be an image or an SVG icon */}
        <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-primary" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6zm-1 8a1 1 0 112 0H3v-2a1 1 0 11-2 0v2z" clipRule="evenodd" />
          </svg>
        </div>
      </div>
    </div>
    <p className="text-sm text-muted-foreground mt-2 text-center sm:text-left">
      <span className="text-accent">150 k+</span> Seats
    </p>
  </div>
  {/* Action Buttons */}
  <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center sm:justify-start">
    <button className="bg-primary text-white font-bold py-3 px-8 rounded-lg shadow-xl hover:shadow-glow transition-colors"
      onClick={() => window.location.href = 'https://jeemain.nta.nic.in/'}
    >
      Apply Now
    </button>
  </div>
</div>

        {/* Inner Nav */}
        <div className="border-b border-border mb-8  sticky top-0 bg-background z-10 pl-10">
          <ul className="flex space-x-2 sm:space-x-6 overflow-x-auto h-16 items-center">
            {['Overview', 'Registration', 'Exam Day', 'Resources', 'Results', 'Opportunities', 'Support'].map(tab => (
              <li
                key={tab}
                className={`font-bold pb-2 cursor-pointer whitespace-nowrap ${
                  activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </li>
            ))}
          </ul>
        </div>

        {/* Main Content and Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 bg-card rounded-xl shadow-lg p-6">
            {renderContent()}
          </div>

          {/* Sidebar */}
         <div className="bg-card rounded-xl shadow-lg p-6 h-fit sticky top-24 hidden lg:block">
  <h3 className="text-xl font-bold text-foreground mb-4">Important Links</h3>
  <ul className="space-y-2 list-disc list-inside">
    <li>
      <a
        href="https://jeemain.nta.nic.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 "
      >
        Official Website
      </a>
    </li>
    <li>
      <a
        href="https://jeemain.nta.nic.in/syllabus/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 "
      >
        Syllabus
      </a>
    </li>
    <li>
      <a
        href="https://nta.ac.in/Downloads"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 "
      >
        Previous Year Questions
      </a>
    </li>
    <li>
      <a
        href="https://jeemain.nta.nic.in/important-dates/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 "
      >
        Important Dates
      </a>
    </li>
    <li>
      <a
        href="https://jeemain.nta.nic.in/downloads/"
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600 hover:text-blue-800 "
      >
        Study Resources
      </a>
    </li>
  </ul>
</div>

        </div>
      </div>
    </div>
  );
};

export default ExamsLayout;