import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const Loading: React.FC<{ message?: string }> = ({ message = 'Loading...' }) => {
  return (
    <div role="status" aria-live="polite" className="flex items-center justify-center p-4">
      <FaSpinner className="animate-spin text-blue-500" aria-hidden="true" />
      <span className="ml-2 text-blue-500" aria-label="loading message">{message}</span>
    </div>
  );
};

export default Loading;