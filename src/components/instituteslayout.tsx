import React, { useState, useEffect, useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Building } from "lucide-react";

import { AboutSection } from './InstitutesPage/about-section';
import { HighlightsSection } from './InstitutesPage/highlights-section';
import { CoursesSection } from './InstitutesPage/courses-section';
import { AdmissionsSection } from './InstitutesPage/admissions-section';
import { PlacementsSection } from './InstitutesPage/placements-section';
import { SeatMatrixSection } from './InstitutesPage/seat-matrix-section';
import { ReviewsSection } from './InstitutesPage/reviews-section';

export const InstitutesLayout = () => {
  const [activeTab, setActiveTab] = useState('about');
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState(null);
  const [collegeData, setCollegeData] = useState(null);
  const [loading, setLoading] = useState(true);

  const location = useLocation();
  const collegeName = location.state?.collegeName || "Amity University, Noida";

  useLayoutEffect(() => {
      window.scrollTo(0, 0);
    }, []); 

  useEffect(() => {
    const fetchCollegeData = async () => {
      try {
        setLoading(true);
        const response = await fetch(`http://localhost:5000/api/college/${encodeURIComponent(collegeName)}`);
        const data = await response.json();
        setCollegeData(data);
      } catch (error) {
        console.error("Failed to fetch college data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCollegeData();
  }, [collegeName]);

  const openModal = (content) => {
    setModalContent(content);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalContent(null);
  };

  // Styled Loader Component
  if (loading)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
        <div className="w-20 h-20 border-4 border-t-primary border-primary/20 rounded-full animate-spin mb-6"></div>
        <p className="text-lg md:text-xl font-medium opacity-80">Loading college details...</p>
      </div>
    );

  if (!collegeData)
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-red-500 bg-background">
        <p className="text-lg md:text-xl font-medium">Failed to load college data.</p>
      </div>
    );

  return (
    <div className="bg-background text-foreground font-inter min-h-screen p-4 md:p-8">
      <div className="container mx-auto">
        <div className="bg-card shadow-lg rounded-xl shadow-elegant">

          {/* Header */}
          <header className="relative h-64 bg-gradient-hero flex flex-col items-center justify-center p-6 text-white rounded-t-xl">
            <div className="flex flex-col items-center z-10 text-center">
              <Building className="w-24 h-24 text-white mb-4" />
            <h1
  className={`mt-4 font-extrabold leading-tight ${
    collegeData.name.split(" ").length > 4
      ? "text-2xl md:text-4xl" // smaller if more than 4 words
      : "text-4xl md:text-6xl" // normal size
  }`}
>
  {collegeData.name}
</h1>
              <p className="text-lg md:text-xl mt-1 opacity-90">{collegeData.location}</p>
            </div>
            <div className="absolute inset-0 bg-black opacity-40 rounded-t-xl"></div>
          </header>

          {/* Navigation Tabs */}
          <nav className="sticky top-0 z-20 bg-card shadow-md border-b border-border">
            <ul className="flex justify-start md:justify-center overflow-x-auto text-sm md:text-base whitespace-nowrap">
              {['about', 'highlights', 'courses', 'admissions', 'seat-matrix', 'placements', 'reviews'].map(tab => (
                <li key={tab}>
                  <button
                    onClick={() => setActiveTab(tab)}
                    className={`block py-4 px-4 md:px-8 font-semibold transition-colors duration-200 
                      ${activeTab === tab 
                        ? 'text-primary border-b-2 border-primary' 
                        : 'text-muted-foreground hover:text-primary hover:border-b-2 hover:border-blue-300'
                      }`}
                  >
                    {tab.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Main Content */}
          <main className="p-6 md:p-12">
            {activeTab === 'about' && <AboutSection aboutData={collegeData.about} />}
            {activeTab === 'highlights' && <HighlightsSection highlights={collegeData.highlights} />}
            {activeTab === 'courses' && <CoursesSection courses={collegeData.courses} seatMatrixData={collegeData.seatMatrix} openModal={openModal} />}
            {activeTab === 'admissions' && <AdmissionsSection admissions={collegeData.admissions} />}
            {activeTab === 'placements' && <PlacementsSection placements={collegeData.placements} />}
            {activeTab === 'seat-matrix' && <SeatMatrixSection seatMatrixData={collegeData.seatMatrix} />}
            {activeTab === 'reviews' && <ReviewsSection reviews={collegeData.reviews} />}
          </main>

          {/* CTA Section */}
          <div className="bg-secondary text-foreground text-center py-10 px-6">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Ready to take the next step?</h3>
            <p className="mb-6 opacity-90 text-muted-foreground text-lg">Explore our programs, get in touch with an admissions counselor, or start your application today.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a href="#" className="bg-primary text-primary-foreground font-bold py-3 px-8 rounded-full shadow-lg hover:bg-primary-foreground hover:text-primary transition-colors transform hover-lift">
                Apply Now
              </a>
              <a href="#" className="bg-transparent border-2 border-primary text-primary font-bold py-3 px-8 rounded-full hover:bg-primary hover:text-primary-foreground transition-colors transform hover-lift">
                Download Brochure
              </a>
            </div>
          </div>

          {/* Footer */}
          <footer className="p-6 text-center text-muted-foreground text-sm border-t border-border">
            &copy; 2023 College Details Component. All rights reserved.
          </footer>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-50 flex items-center justify-center animate-fade-in">
          <div className="relative bg-card rounded-lg shadow-xl max-w-4xl w-full mx-4 my-8 md:my-16">
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="p-8 md:p-12">{modalContent}</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstitutesLayout;
