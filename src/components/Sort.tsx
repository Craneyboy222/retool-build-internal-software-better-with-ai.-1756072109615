import React from 'react';

interface SortProps {
  options: string[];
  onSortChange: (selectedOption: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <div className="mb-4">
      <label htmlFor="sort" className="block text-sm font-medium text-gray-700">
        Sort
      </label>
      <select
        id="sort"
        name="sort"
        onChange={(e) => onSortChange(e.target.value)}
        className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Sort;