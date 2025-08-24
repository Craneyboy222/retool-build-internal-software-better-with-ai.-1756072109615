import React, { useState } from 'react';

interface RatingProps {
  initialRating?: number;
  maxRating: number;
  onRate: (rating: number) => void;
}

const Rating: React.FC<RatingProps> = ({ initialRating = 0, maxRating, onRate }) => {
  const [currentRating, setCurrentRating] = useState(initialRating);

  const handleRate = (rating: number) => {
    setCurrentRating(rating);
    onRate(rating);
  };

  return (
    <div className="flex">
      {Array.from({ length: maxRating }, (_, index) => (
        <button
          key={index}
          onClick={() => handleRate(index + 1)}
          className={`w-8 h-8 ${currentRating > index ? 'text-yellow-500' : 'text-gray-400'}`}
          aria-label={`Rate ${index + 1}`}
        >
          &#9733;
        </button>
      ))}
    </div>
  );
};

export default Rating;