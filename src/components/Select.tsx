import React, { SelectHTMLAttributes } from 'react';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  name: string;
  options: { label: string; value: string }[];
}

const Select: React.FC<SelectProps> = ({ label, name, options, ...props }) => {
  return (
    <div className="flex flex-col mb-4">
      <label htmlFor={name} className="mb-2 text-sm font-bold text-gray-700">
        {label}
      </label>
      <select
        id={name}
        name={name}
        className="px-3 py-2 border rounded shadow appearance-none focus:outline-none focus:ring focus:border-blue-300"
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Select;