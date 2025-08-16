import React from 'react';
import { CheckCircle } from "lucide-react";

export const AboutSection = ({ aboutData }) => {
  if (!aboutData) return null;

  const { intro, mission, infrastructure, details, founderMessage, recognitions, awards } = aboutData;

  // Use the provided image
  const campusImage = "https://placehold.co/600x400/2c3e50/ecf0f1?text=Campus+Life";

  return (
    <section id="about" className="animate-fade-in">
      <h2 className="text-3xl font-bold text-foreground mb-6">About {aboutData.name}</h2>
      
      
      {/* Intro + Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>{intro}</p>
          <p><strong>Mission:</strong> {mission}</p>
          <p><strong>Infrastructure:</strong> {infrastructure}</p>

          <div className="mt-4">
            <h3 className="text-2xl font-bold text-foreground mb-4">Why Choose {aboutData.name}?</h3>
            <ul className="space-y-2">
              {details.keyFeatures.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-primary mr-2 flex-shrink-0" />
                  <span className="text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Campus Image */}
        <div className="w-full h-84 rounded-2xl shadow-lg overflow-hidden">
          <img 
            src={campusImage} 
            alt="Campus Life" 
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Founder Message */}
      <div className="mt-12 p-8 bg-secondary text-secondary-foreground rounded-2xl shadow-inner">
        <h3 className="text-2xl font-bold text-foreground mb-4">A Message from the Founder</h3>
        <blockquote className="italic border-l-4 border-primary pl-4 text-lg">
          <p>"{founderMessage.text}"</p>
          <footer className="mt-4 text-sm font-semibold text-primary">
            — {founderMessage.author}, {founderMessage.title}
          </footer>
        </blockquote>
      </div>

      {/* Recognitions & Awards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold text-foreground mb-4">Recognitions & Accreditations</h3>
          <div className="space-y-4">
            {recognitions.map((item, index) => (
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
            {awards.map((item, index) => (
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
