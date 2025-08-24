import React from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selectedOption: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  return (
    <div className="mb-4">
      <label htmlFor="filter" className="block text-sm font-medium text-gray-700">
        Filter
      </label>
      <select
        id="filter"
        name="filter"
        onChange={(e) => onFilterChange(e.target.value)}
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

export default Filter;