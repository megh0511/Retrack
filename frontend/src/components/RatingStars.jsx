import React from 'react';
import { Star } from 'lucide-react';

const RatingStars = ({ rating, max = 5, size = 18, color = 'text-amber-500' }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 >= 0.5;
  const emptyStars = max - fullStars - (halfStar ? 1 : 0);

  return (
    <div className={`flex items-center gap-1 ${color}`}>
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} size={size} fill="currentColor" />
      ))}
      {halfStar && (
        <div className="relative">
          <Star size={size} className="text-slate-300" />
          <div className="absolute inset-0 overflow-hidden w-1/2">
            <Star size={size} fill="currentColor" />
          </div>
        </div>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} size={size} className="text-slate-200" />
      ))}
      <span className="ml-2 text-sm font-bold text-slate-700">{rating} / {max}</span>
    </div>
  );
};

export default RatingStars;
