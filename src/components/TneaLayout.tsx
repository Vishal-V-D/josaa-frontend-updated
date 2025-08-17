import React, { useState, useEffect, useLayoutEffect } from 'react';
import { Building, Filter, SlidersHorizontal, ArrowUp, ArrowDown, CheckCircle } from "lucide-react";
import { FaUserGraduate, FaLaptopCode, FaBuilding, FaChartLine, FaStar } from 'react-icons/fa6';
import { useLocation } from 'react-router-dom';

// Type definitions for a cleaner and more robust codebase
interface Course {
  id: string;
  name: string;
  specialization: string;
  details: string;
  duration: string;
  seats: number;
  category: string;
  seat_matrix: { category: string; seats: number }[];
}

interface CollegeData {
  name: string;
  location: string;
  about: any; // You can refine this type later
  highlights: any;
  courses: Course[];
  admissions: any;
  placements: any;
  seatMatrix: any;
  reviews: any;
}

// Sub-components
const AboutSection = ({ aboutData }: { aboutData: any }) => {
  if (!aboutData) return null;

  const { intro, mission, vision, infrastructure, details, founderMessage, recognitions, awards } = aboutData;

  const campusImage = "https://placehold.co/600x400/2c3e50/ecf0f1?text=Campus+Life";

  return (
    <section id="about" className="animate-fade-in p-6 md:p-12">
      <h2 className="text-3xl font-bold text-foreground mb-6">About {aboutData.name}</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>{intro}</p>
          <p><strong>Mission:</strong> {mission}</p>
          <p><strong>Vision:</strong> {vision}</p>
          <p><strong>Infrastructure:</strong> {infrastructure}</p>

          <div className="mt-4">
            <h3 className="text-2xl font-bold text-foreground mb-4">Why Choose {aboutData.name}?</h3>
            <ul className="space-y-2">
              {details?.keyFeatures?.map((feature: string, index: number) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary mr-2 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="w-full h-84 rounded-2xl shadow-lg overflow-hidden">
          <img
            src={campusImage}
            alt="Campus Life"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="mt-12 p-8 bg-secondary text-secondary-foreground rounded-2xl shadow-inner">
        <h3 className="text-2xl font-bold text-foreground mb-4">A Message from the Founder</h3>
        <blockquote className="italic border-l-4 border-primary pl-4 text-lg">
          <p>"{founderMessage?.text}"</p>
          <footer className="mt-4 text-sm font-semibold text-primary">
            — {founderMessage?.author}, {founderMessage?.title}
          </footer>
        </blockquote>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Recognitions & Accreditations</h3>
          <div className="space-y-4">
            {recognitions?.map((item: string, index: number) => (
              <div key={index} className="flex items-start bg-card p-4 rounded-lg shadow-sm">
                <CheckCircle className="h-6 w-6 text-primary mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Awards & Achievements</h3>
          <div className="space-y-4">
            {awards?.map((item: string, index: number) => (
              <div key={index} className="flex items-start bg-card p-4 rounded-lg shadow-sm">
                <CheckCircle className="h-6 w-6 text-accent mr-3 flex-shrink-0" />
                <span className="text-muted-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const iconMap: { [key: string]: JSX.Element } = {
  FaUserGraduate: <FaUserGraduate className="h-6 w-6 text-primary mr-3 flex-shrink-0" />,
  FaLaptopCode: <FaLaptopCode className="h-6 w-6 text-primary mr-3 flex-shrink-0" />,
  FaBuilding: <FaBuilding className="h-6 w-6 text-primary mr-3 flex-shrink-0" />,
  FaChartLine: <FaChartLine className="h-6 w-6 text-primary mr-3 flex-shrink-0" />,
};

const HighlightsSection = ({ highlights }: { highlights: any[] }) => {
  if (!highlights) return null;

  return (
    <section id="highlights" className="animate-fade-in p-6 md:p-12">
      <h2 className="text-3xl font-bold text-foreground mb-6">Key Highlights</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {highlights.map((highlight, index) => (
          <div
            key={index}
            className="flex items-start bg-card p-6 rounded-lg shadow-md border-l-4 border-primary transition-shadow hover:shadow-xl"
          >
            {iconMap[highlight.icon as keyof typeof iconMap] || <FaStar className="h-6 w-6 text-primary mr-3 flex-shrink-0" />}
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-2 flex items-center">
                <span className="text-primary font-bold mr-2">{highlight.value}</span> {highlight.label}
              </h3>
              <p className="text-muted-foreground leading-relaxed">{highlight.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

interface SeatMatrixTableProps {
  data: { category: string; seats: number }[];
}

const SeatMatrixTable: React.FC<SeatMatrixTableProps> = ({ data }) => {
  if (!data || data.length === 0) {
    return <div className="text-muted-foreground text-center p-4">No seat matrix data available.</div>;
  }
  return (
    <div className="overflow-x-auto">
      <h3 className="text-xl font-bold mb-4">Seat Distribution</h3>
      <table className="min-w-full divide-y divide-border rounded-lg overflow-hidden">
        <thead className="bg-secondary">
          <tr>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase tracking-wider">
              Category
            </th>
            <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-foreground uppercase tracking-wider">
              Seats
            </th>
          </tr>
        </thead>
        <tbody className="bg-card divide-y divide-border">
          {data.map((row, index) => (
            <tr key={index}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-foreground">{row.category}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">{row.seats}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const CoursesSection = ({ courses }: { courses: Course[] }) => {
  if (!courses || courses.length === 0) return null;
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [collapsedCategories, setCollapsedCategories] = useState<{ [key: string]: boolean }>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCourseData, setSelectedCourseData] = useState<Course | null>(null);

  const specializations = [...new Set(courses.map(c => c.specialization))];

  const coursesByCategory = courses.reduce((acc, course) => {
    const categoryName = course.category || 'Other Programs';
    if (!acc[categoryName]) {
      acc[categoryName] = [];
    }
    acc[categoryName].push(course);
    return acc;
  }, {} as { [key: string]: Course[] });

  const filteredCourses = Object.values(coursesByCategory)
    .flat()
    .filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()) || c.specialization.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(c => filter === 'All' || c.specialization === filter);

  const toggleCategory = (category: string) => {
    setCollapsedCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  const handleViewDetailsClick = (course: Course) => {
    setSelectedCourseData(course);
    setIsModalOpen(true);
  };

  return (
    <section id="courses" className="animate-fade-in p-6 md:p-12">
      <div className="bg-secondary p-6 rounded-lg shadow-md mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Available Courses</h2>
            <p className="text-xl font-normal text-muted-foreground">{filteredCourses.length} Courses</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 sm:mt-0 items-end sm:items-center w-full sm:w-auto">
            <input type="text" placeholder="Search..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full sm:w-auto pl-4 pr-4 py-3 rounded-lg border border-border bg-card text-foreground" />
            <select value={filter} onChange={e => setFilter(e.target.value)} className="w-full sm:w-auto pl-4 pr-10 py-3 rounded-lg border border-border bg-card text-foreground" >
              <option value="All">All Specializations</option>
              {specializations.map((spec, i) => (
                <option key={spec || i} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {Object.keys(coursesByCategory).map((category, index) => {
        const coursesInThisCategory = coursesByCategory[category].filter(c => filteredCourses.some(fc => fc.id === c.id));
        if (coursesInThisCategory.length === 0) return null;
        return (
          <div key={index} className="mb-8">
            <h3
              className="text-2xl font-bold text-foreground cursor-pointer flex items-center justify-between pb-2 border-b-2 border-primary-foreground mb-4"
              onClick={() => toggleCategory(category)}
            >
              {category}
              {collapsedCategories[category] ? <ArrowDown className="h-5 w-5" /> : <ArrowUp className="h-5 w-5" />}
            </h3>
            {!collapsedCategories[category] && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {coursesInThisCategory.map(course => (
                  <div key={course.id} className="bg-card p-6 rounded-2xl shadow-md border border-border flex flex-col justify-between">
                    <div>
                      <h4 className="text-lg font-semibold">{course.name}</h4>
                      <p className="text-xs text-muted-foreground mt-1">Specialization: {course.specialization}</p>
                      <p className="text-sm text-muted-foreground mt-4">{course.details}</p>
                    </div>
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-4">
                      <div className="flex flex-col text-sm text-muted-foreground min-w-[120px]">
                        <p><strong>Duration:</strong> {course.duration}</p>
                        <p><strong>Seats:</strong> {course.seats}</p>
                      </div>
                      <div className="mt-4 md:mt-0 flex gap-4">
                        <button
                          onClick={() => handleViewDetailsClick(course)}
                          className="bg-primary text-primary-foreground text-sm font-semibold py-2 px-4 rounded-lg"
                        >
                          Seat<br />Matrix
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}

      {filteredCourses.length === 0 && (
        <div className="text-center p-8 text-muted-foreground">
          <p>No courses match your search or filter criteria.</p>
        </div>
      )}

      {isModalOpen && selectedCourseData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
          <div className="bg-card p-6 rounded-lg shadow-xl max-w-2xl w-full mx-4 relative">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h3 className="text-xl font-bold mb-4">Seat Matrix for {selectedCourseData.name}</h3>
            {selectedCourseData.seat_matrix && <SeatMatrixTable data={selectedCourseData.seat_matrix} />}
            {!selectedCourseData.seat_matrix && <div className="text-muted-foreground text-center">No seat matrix data available.</div>}
          </div>
        </div>
      )}
    </section>
  );
};

const AdmissionsSection = ({ admissions }: { admissions: any }) => {
  if (!admissions) return null;
  const { eligibility, applicationProcess, entranceExams, scholarships, admissionsStats } = admissions;

  return (
    <section id="admissions" className="animate-fade-in p-6 md:p-12">
      <h2 className="text-3xl font-bold text-foreground mb-6">Admissions</h2>
      <div className="space-y-12">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Eligibility Criteria</h3>
          <div className="bg-card p-6 rounded-2xl shadow-md border border-border space-y-4">
            <p className="text-muted-foreground"><strong>Undergraduate:</strong> {eligibility?.undergraduate}</p>
            <p className="text-muted-foreground"><strong>Postgraduate:</strong> {eligibility?.postgraduate}</p>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Application Process</h3>
          <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
            {applicationProcess?.map((step: string, index: number) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Entrance Exams Accepted</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border">
              <h4 className="text-xl font-semibold text-primary mb-2">National Level</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {entranceExams?.national?.map((exam: any, index: number) => (
                  <li key={index}><strong>{exam.name}:</strong> {exam.description}</li>
                ))}
              </ul>
            </div>
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border">
              <h4 className="text-xl font-semibold text-primary mb-2">State Level</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {entranceExams?.state?.map((exam: any, index: number) => (
                  <li key={index}><strong>{exam.name}:</strong> {exam.description}</li>
                ))}
              </ul>
            </div>
            <div className="bg-card p-6 rounded-2xl shadow-md border border-border col-span-1 md:col-span-2">
              <h4 className="text-xl font-semibold text-primary mb-2">University Level</h4>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                {entranceExams?.university?.map((exam: any, index: number) => (
                  <li key={index}><strong>{exam.name}:</strong> {exam.description}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Scholarships</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {scholarships?.map((scholarship: any, index: number) => (
              <div key={index} className="bg-card p-6 rounded-2xl shadow-md border border-border">
                <h4 className="text-xl font-semibold text-accent mb-2">{scholarship.type}</h4>
                <p className="text-sm text-muted-foreground">{scholarship.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Admissions Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {admissionsStats?.map((stats: any, index: number) => (
              <div key={index} className="bg-card p-6 rounded-2xl shadow-md text-center border border-border">
                <p className="text-3xl font-bold text-primary">{stats.accepted}</p>
                <p className="text-sm text-muted-foreground mt-2">Accepted Students in {stats.year}</p>
                <p className="text-xs text-muted-foreground mt-1">Acceptance Rate: {stats.acceptanceRate}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const PlacementsSection = ({ placements }: { placements: any }) => {
  if (!placements) return null;

  const { averageSalary, highestSalary, topRecruiters } = placements;

  return (
    <section id="placements" className="animate-fade-in p-6 md:p-12">
      <h2 className="text-3xl font-bold text-foreground mb-6">Placements</h2>
      <div className="bg-secondary p-8 rounded-2xl shadow-lg border border-border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Salary Info */}
          <div>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-muted-foreground">Average Salary</span>
                <p className="text-3xl font-bold text-primary">{averageSalary}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-muted-foreground">Highest Salary</span>
                <p className="text-3xl font-bold text-primary">{highestSalary}</p>
              </div>
            </div>
          </div>

          {/* Top Recruiters */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Top Recruiters</h3>
            <div className="flex flex-wrap gap-2">
              {topRecruiters?.map((company: string, index: number) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-muted text-foreground rounded-full text-sm font-medium"
                >
                  {company}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SeatMatrixSection = ({ seatMatrixData }: { seatMatrixData: any }) => {
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState<{ key: string | null; direction: 'asc' | 'desc' }>({ key: null, direction: 'asc' });

  if (!seatMatrixData || seatMatrixData.length === 0) return null;

  const filteredData = seatMatrixData.filter(
    (row: any) =>
      Object.values(row).some(
        (val) => typeof val === "string" && val.toLowerCase().includes(search.toLowerCase())
      )
  );

  const requestSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key: string) => {
    if (sortConfig.key !== key) {
      return null;
    }
    return sortConfig.direction === 'asc' ? <ArrowUp className="h-4 w-4 ml-2" /> : <ArrowDown className="h-4 w-4 ml-2" />;
  };

  const orderedHeaders = ["Program Name", "OPEN", "OBC-NCL", "SC", "ST", "GEN-EWS", "Total (includes Female Supernumerary)"];

  return (
    <section id="seat-matrix" className="animate-fade-in p-6 md:p-12">
      <h2 className="text-3xl font-bold text-foreground mb-6">Seat Matrix</h2>
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex items-center space-x-2">
          <Filter className="h-5 w-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search programs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-auto px-4 py-2 rounded-lg border border-border bg-card text-foreground"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg shadow-md border border-border">
        <table className="min-w-full divide-y divide-border">
          <thead className="bg-secondary">
            <tr>
              {orderedHeaders.map((key) => (
                <th
                  key={key}
                  className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider cursor-pointer select-none"
                  onClick={() => requestSort(key)}
                >
                  <div className="flex items-center">
                    {key}
                    {getSortIcon(key)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-card divide-y divide-border text-foreground">
            {filteredData.map((row: any, idx: number) => (
              <tr key={idx} className="hover:bg-accent/10 transition-colors">
                {orderedHeaders.map((key) => (
                  <td key={key} className="px-6 py-4 whitespace-nowrap text-sm">
                    {row[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <div className="p-8 text-center text-muted-foreground italic bg-card">
            No matching data found.
          </div>
        )}
      </div>
    </section>
  );
};

const ReviewsSection = ({ reviews }: { reviews: any[] }) => {
  if (!reviews) return null;
  return (
    <section id="reviews" className="animate-fade-in p-6 md:p-12">
      <h2 className="text-3xl font-bold text-foreground mb-6">Student Reviews</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {reviews.map((review, index) => (
          <div key={index} className="bg-card p-6 rounded-2xl shadow-lg border border-border">
            <div className="flex items-center mb-2">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className={`h-4 w-4 ${i < review.rating ? 'text-yellow-400' : 'text-gray-300'}`} />
              ))}
            </div>
            <p className="text-sm text-muted-foreground italic">"{review.text}"</p>
            <p className="text-sm font-medium text-foreground mt-4">- {review.author}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

const TneaLayout: React.FC = () => {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('About');
  const [collegeData, setCollegeData] = useState<CollegeData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const collegeName = location.state?.collegeName;

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [collegeName]);

  useEffect(() => {
    const fetchCollegeData = async () => {
      if (!collegeName) {
        setLoading(false);
        setCollegeData(null);
        setError(null);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const response = await fetch('http://localhost:5000/api/college', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ collegeName }),
        });

        if (!response.ok) {
          throw new Error('Failed to fetch college data.');
        }

        const data = await response.json();
        setCollegeData(data);
      } catch (err: any) {
        setError("An error occurred while fetching college data. Please try again.");
        console.error("Fetch error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCollegeData();
  }, [collegeName]);

  const TABS = [
    'About',
    'Highlights',
    'Courses',
    'Admissions',
    'Placements',
    'Seat Matrix',
    'Reviews',
  ];

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex justify-center items-center min-h-[500px] text-primary">
          <svg className="animate-spin -ml-1 mr-3 h-10 w-10 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span className="text-lg">Loading college data...</span>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex justify-center items-center min-h-[500px] text-center text-red-500">
          <p>{error}</p>
        </div>
      );
    }

    if (!collegeData) {
      return (
        <div className="flex justify-center items-center min-h-[500px] text-center text-muted-foreground">
          <p>Please select a college from the list to view details.</p>
        </div>
      );
    }

    switch (activeTab) {
      case 'About':
        return <AboutSection aboutData={collegeData.about} />;
      case 'Highlights':
        return <HighlightsSection highlights={collegeData.highlights} />;
      case 'Courses':
        return <CoursesSection courses={collegeData.courses} />;
      case 'Admissions':
        return <AdmissionsSection admissions={collegeData.admissions} />;
      case 'Placements':
        return <PlacementsSection placements={collegeData.placements} />;
      case 'Seat Matrix':
        return <SeatMatrixSection seatMatrixData={collegeData.seatMatrix} />;
      case 'Reviews':
        return <ReviewsSection reviews={collegeData.reviews} />;
      default:
        return <AboutSection aboutData={collegeData.about} />;
    }
  };

  return (
    <div className="bg-background text-foreground font-inter min-h-screen p-4 md:p-8">
      <div className="container mt-10 mx-auto">
        <div className="bg-card shadow-lg rounded-xl shadow-elegant">
          <header className="relative h-64 bg-gradient-hero flex flex-col items-center justify-center p-6 text-white rounded-t-xl">
            <div className="flex flex-col items-center z-10 text-center">
              <Building className="w-24 h-24 text-white mb-4" />
              <h1 className="text-3xl font-extrabold md:text-5xl drop-shadow-md">{collegeData?.name || "Select a College"}</h1>
              <p className="text-lg md:text-xl font-medium drop-shadow-sm">{collegeData?.location || "Tamil Nadu, India"}</p>
            </div>
          </header>

          <div className="w-full bg-card shadow-md sticky top-0 z-10 border-b border-border">
            <ul className="container mx-auto flex flex-nowrap overflow-x-auto justify-start md:justify-center space-x-8 px-4 md:px-8 py-4 no-scrollbar">
              {TABS.map((tab) => (
                <li
                  key={tab}
                  className={`font-bold pb-2 cursor-pointer whitespace-nowrap transition-colors duration-200 ${
                    activeTab === tab ? 'text-primary border-b-2 border-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </li>
              ))}
            </ul>
          </div>

          <main className="p-6 md:p-8">
            {renderContent()}
          </main>
        </div>
      </div>

      <div className="bg-secondary text-foreground text-center py-10 px-6 w-full mt-8">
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

      <footer className="p-6 text-center text-muted-foreground text-sm border-t border-border w-full mt-8">
        &copy; 2023 College Details Component. All rights reserved.
      </footer>
    </div>
  );
};

export default TneaLayout;