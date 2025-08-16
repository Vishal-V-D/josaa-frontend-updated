import React from 'react';

interface Placements {
  averageSalary: string;
  highestSalary: string;
  topRecruiters: string[];
}

interface PlacementsSectionProps {
  placements: Placements;
}

export const PlacementsSection: React.FC<PlacementsSectionProps> = ({ placements }) => {
  if (!placements) return null;

  const { averageSalary, highestSalary, topRecruiters } = placements;

  return (
    <section id="placements" className="animate-fade-in">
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
              {topRecruiters.map((company, index) => (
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

        {/* Download Button */}
        <div className="mt-8 text-center">
          <a
            href="#"
            className="inline-block bg-primary text-primary-foreground font-bold py-3 px-8 rounded-full shadow-lg hover:bg-primary-foreground hover:text-primary transition-colors transform hover-lift"
          >
            Download Placement Report
          </a>
        </div>
      </div>
    </section>
  );
};
