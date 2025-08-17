import React, { useState, useEffect, useLayoutEffect } from 'react';
import { useParams } from 'react-router-dom';

const ExamsLayout: React.FC = () => {
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { examName } = useParams();
  const [activeTab, setActiveTab] = useState('Overview');
  const [examData, setExamData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchExamData = async () => {
      if (!examName) {
        setIsLoading(false);
        setError("No exam specified in the URL.");
        return;
      }

      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`http://localhost:5000/api/exam/${encodeURIComponent(examName)}`);

        if (!response.ok) {
          throw new Error('Failed to fetch exam data.');
        }
        const data = await response.json();
        setExamData(data);
      } catch (err) {
        setError("An error occurred while fetching data.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchExamData();
  }, [examName]);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex justify-center items-center py-16">
          <svg
            className="animate-spin h-10 w-10 text-primary"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v8z"
            ></path>
          </svg>
        </div>
      );
    }

    if (error) {
      return <div className="p-8 text-center text-destructive">{error}</div>;
    }

    if (!examData) {
      return (
        <div className="p-8 text-center text-muted-foreground">
          No data available for this exam.
        </div>
      );
    }

    const renderSectionContent = (sectionKey: string) => {
      const content = examData.data[activeTab][sectionKey].content;
      if (Array.isArray(content)) {
        return content.map((item: any, index: number) => {
          if (item.type === 'paragraph') {
            return (
              <p key={index} className="text-muted-foreground mt-2 leading-relaxed">
                {item.text}
              </p>
            );
          }
          if (item.type === 'points') {
            return (
              <ul
                key={index}
                className="list-disc list-inside text-muted-foreground mt-2 space-y-2"
              >
                {item.list.map((point: string, pIndex: number) => (
                  <li
                    key={pIndex}
                    className="leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: point }}
                  />
                ))}
              </ul>
            );
          }
          return null;
        });
      }
      return (
        <p className="text-muted-foreground mt-2 leading-relaxed">
          {content}
        </p>
      );
    };

    // ---------------- Tab Content ----------------
    switch (activeTab) {
      case 'Overview':
        return (
          <section id="exam-overview" className="mb-8 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">📝 1. Exam Overview</h2>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Overview.about.title}</h3>
              {renderSectionContent('about')}
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Overview.structure.title}</h3>
              {renderSectionContent('structure')}
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Overview.syllabus.title}</h3>
              {renderSectionContent('syllabus')}
            </div>
          </section>
        );
      case 'Registration':
        return (
          <section id="registration" className="mb-8 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">2. Registration & Eligibility</h2>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Registration.prerequisites.title}</h3>
              {renderSectionContent('prerequisites')}
            </div>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Registration.dates.title}</h3>
              {renderSectionContent('dates')}
            </div>
          </section>
        );
      case 'Exam Day':
        return (
          <section id="exam-day" className="mb-8 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">3. Exam Day Guidelines</h2>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data['Exam Day'].guidelines.title}</h3>
              {renderSectionContent('guidelines')}
            </div>
          </section>
        );
      case 'Resources':
        return (
          <section id="prep-resources" className="mb-8 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">4. Preparation Resources</h2>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Resources.guides.title}</h3>
              {renderSectionContent('guides')}
            </div>
          </section>
        );
      case 'Results':
        return (
          <section id="results" className="mb-8 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">5. Results & Analysis</h2>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Results.declaration.title}</h3>
              {renderSectionContent('declaration')}
            </div>
          </section>
        );
      case 'Opportunities':
        return (
          <section id="opportunities" className="mb-8 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">6. Opportunities & Acceptance</h2>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Opportunities.careerPaths.title}</h3>
              {renderSectionContent('careerPaths')}
            </div>
          </section>
        );
      case 'Support':
        return (
          <section id="references" className="mb-8 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4">7. Official References & Support</h2>
            <div className="p-4 bg-secondary rounded-lg">
              <h3 className="text-lg font-semibold text-secondary-foreground">{examData.data.Support.officialWebsite.title}</h3>
              {renderSectionContent('officialWebsite')}
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <div className="container mx-auto mt-10 px-4 py-8 max-w-full sm:max-w-[90%] md:max-w-[80%] lg:max-w-[90%]">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-800 dark:to-gray-900 rounded-t-xl p-8 shadow-lg">
          <div className="mb-8">
            <p className="text-sm text-muted-foreground mb-2">Home &gt; {examData?.mainTitle || 'Exam'}</p>
            <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-foreground leading-tight text-center sm:text-left">
                {examData?.mainTitle || 'Exam Details'}
              </h1>
              <div className="relative">
                <div className="w-24 h-24 bg-card rounded-full flex items-center justify-center shadow-md">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-primary" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2H4zm0 2h12v8H4V6zm-1 8a1 1 0 112 0H3v-2a1 1 0 11-2 0v2z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-2 text-center sm:text-left">
              <span className="text-accent font-semibold">{examData?.seatCount || 'N/A'}</span> Seats
            </p>
          </div>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center sm:justify-start">
            <button
              className="bg-primary text-white font-bold py-3 px-8 rounded-lg shadow-xl hover:shadow-glow transition-colors"
              onClick={() => window.open(examData?.applyLink || '#', '_blank')}
            >
              Apply Now
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-border mb-8 sticky top-0 bg-background z-10 pl-4 sm:pl-10">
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

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Content */}
          <div className="lg:col-span-2 bg-card rounded-xl shadow-lg p-6">
            {renderContent()}
          </div>

          {/* Sidebar */}
          <div className="bg-card rounded-xl shadow-lg p-6 h-fit sticky top-24 hidden lg:block">
            <h3 className="text-xl font-bold text-foreground mb-4">Important Links</h3>
            <ul className="space-y-2 list-disc list-inside">
              {examData?.links?.map((link: any, index: number) => (
                <li key={index}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExamsLayout;
