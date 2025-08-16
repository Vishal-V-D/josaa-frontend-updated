import React, { useState, useMemo } from 'react';

// A minimal SeatMatrixTable to resolve the type error and display data clearly
interface SeatMatrixTableProps {
  data: { category: string; seats: number | string }[];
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


interface Course {
  id: number;
  name: string;
  duration: string;
  seats: number;
  category: string;
  specialization: string;
  details: string;
  eligibility: string;
}

interface JoSAAItem {
  [key: string]: string | number | null;
  "Institute Name": string;
  "Program Name": string;
}

interface CoursesSectionProps {
  courses: Course[];
  seatMatrixData: JoSAAItem[];
  openModal: (content: React.ReactNode) => void;
}

export const CoursesSection: React.FC<CoursesSectionProps> = ({ courses, seatMatrixData, openModal }) => {
  if (!courses || courses.length === 0) return null;

  const [searchTerm, setSearchTerm] = useState<string>('');
  const [filter, setFilter] = useState<string>('All');
  const [collapsedCategories, setCollapsedCategories] = useState<Record<string, boolean>>({});

  const specializations: string[] = [...new Set(courses.map(c => c.specialization))];
  const mainCategories: string[] = [...new Set(courses.map(c => c.category))];

  const filteredCourses = courses
    .filter(c =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.specialization.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(c => filter === 'All' || c.specialization === filter);

  const coursesByCategory: Record<string, Course[]> = mainCategories.reduce((acc, cat) => {
    acc[cat] = filteredCourses.filter(c => c.category === cat);
    return acc;
  }, {} as Record<string, Course[]>);

  const toggleCategory = (category: string) => {
    setCollapsedCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  const cleanData = useMemo(() => {
    return seatMatrixData
      .filter(row => {
        const program = row["Program Name"]?.toString().trim();
        // Keep only the rows with a valid program name that are not a total summary
        return program && !program.includes("Program-Total") && !program.includes("TotalSeat Capacity");
      })
      .reduce((acc, row) => {
        const programName = row["Program Name"]?.toString().trim() ?? "";
        if (!acc[programName]) {
          acc[programName] = [];
        }
        
        // Dynamically find all category-specific columns and their values
        const categories = Object.keys(row).filter(key => 
          key.includes("PwD") || 
          ["GEN-EWS", "OBC-NCL", "OPEN", "SC", "ST"].includes(key)
        );

        // Add a row for each category to the data
        categories.forEach(cat => {
            const seats = parseInt(row[cat]?.toString() || '0', 10);
            if (seats > 0) {
                acc[programName].push({
                    category: cat,
                    seats: seats,
                });
            }
        });

        // Add a row for the total seats
        const totalSeats = parseInt(row["Total (includes Female Supernumerary)"]?.toString() || '0', 10);
        if (totalSeats > 0 && !acc[programName].some(d => d.category === 'Total')) {
             acc[programName].push({
                category: "Total",
                seats: totalSeats
            });
        }
        
        return acc;
      }, {} as Record<string, { category: string; seats: number | string }[]>);
  }, [seatMatrixData]);

  const handleViewDetailsClick = (courseName: string) => {
    const matrixData = cleanData[courseName] || [];
    openModal(<SeatMatrixTable data={matrixData} />);
  };

  return (
    <section id="courses" className="animate-fade-in">
      {/* Search & Filter UI */}
      <div className="bg-secondary p-6 rounded-lg shadow-md mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Available Courses</h2>
            <p className="text-xl font-normal text-muted-foreground">{filteredCourses.length} Courses</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-4 sm:mt-0 items-end sm:items-center w-full sm:w-auto">
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="w-full sm:w-auto pl-4 pr-4 py-3 rounded-lg border border-border bg-card text-foreground"
            />
            <select
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="w-full sm:w-auto pl-4 pr-10 py-3 rounded-lg border border-border bg-card text-foreground"
            >
              <option value="All">All Specializations</option>
              {specializations.map((spec, i) => (
                <option key={i} value={spec}>{spec}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Course List */}
      {Object.keys(coursesByCategory).map(cat => {
        const categoryCourses = coursesByCategory[cat];
        if (categoryCourses.length === 0) return null;

        const isCollapsed = collapsedCategories[cat];

        return (
          <div key={cat} className="mb-10">
            <h3
              className="text-2xl font-bold text-foreground mb-1 flex justify-between items-center cursor-pointer"
              onClick={() => toggleCategory(cat)}
            >
              {cat}
              <span className="text-sm text-muted-foreground">{categoryCourses.length} Courses</span>
            </h3>

            {!isCollapsed && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4 animate-fade-in">
                {categoryCourses.map(course => (
                  <div key={course.id} className="bg-card p-6 rounded-lg shadow-lg border-l-4 border-primary">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
                      <div>
                        <h4 className="text-lg font-semibold">{course.name}</h4>
                        <p className="text-xs text-muted-foreground mt-1">Specialization: {course.specialization}</p>
                      </div>
                      <div className="flex flex-col sm:flex-row items-start sm:items-center mt-4 md:mt-0 gap-4">
                        <div className="flex flex-col text-xs text-muted-foreground min-w-[120px]">
                          <p><strong>Duration:</strong> {course.duration}</p>
                          <p><strong>Seats:</strong> {course.seats}</p>
                        </div>
                        <button
                          onClick={() => handleViewDetailsClick(course.name)}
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
    </section>
  );
};