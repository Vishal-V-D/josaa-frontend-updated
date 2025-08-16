import React from 'react';
import { FaStar } from 'react-icons/fa';

export const ReviewsSection = ({ reviews }) => {
  if (!reviews) return null;
  return (
    <section id="reviews" className="animate-fade-in">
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