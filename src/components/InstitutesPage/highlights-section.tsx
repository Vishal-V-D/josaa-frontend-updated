import React from 'react';
import { FaUserGraduate, FaLaptopCode, FaBuilding, FaChartLine } from 'react-icons/fa6';

// Map string keys to icon components
const iconMap = {
  FaUserGraduate: <FaUserGraduate className="h-6 w-6 text-primary mr-3 flex-shrink-0" />,
  FaLaptopCode: <FaLaptopCode className="h-6 w-6 text-primary mr-3 flex-shrink-0" />,
  FaBuilding: <FaBuilding className="h-6 w-6 text-primary mr-3 flex-shrink-0" />,
  FaChartLine: <FaChartLine className="h-6 w-6 text-primary mr-3 flex-shrink-0" />,
};

export const HighlightsSection = ({ highlights }) => {
  if (!highlights) return null;

  return (
    <section id="highlights" className="animate-fade-in">
      <h2 className="text-3xl font-bold text-foreground mb-6">Key Highlights</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {highlights.map((highlight, index) => (
          <div
            key={index}
            className="flex items-start bg-card p-6 rounded-lg shadow-md border-l-4 border-primary transition-shadow hover:shadow-xl"
          >
            {/* Use iconMap to render correct icon */}
            {iconMap[highlight.icon]}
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
