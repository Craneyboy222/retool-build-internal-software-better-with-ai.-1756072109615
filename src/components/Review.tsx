import React from 'react';

interface ReviewProps {
  user: string;
  rating: number;
  comment: string;
}

const Review: React.FC<ReviewProps> = ({ user, rating, comment }) => {
  return (
    <div className="p-4 bg-white shadow rounded mb-4">
      <div className="flex items-center mb-2">
        <h3 className="text-lg font-semibold mr-2">{user}</h3>
        <span className="text-yellow-500">{'★'.repeat(rating)}</span>
        <span className="text-gray-400 ml-1">{'☆'.repeat(5 - rating)}</span>
      </div>
      <p className="text-gray-700">{comment}</p>
    </div>
  );
};

export default Review;
