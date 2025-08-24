import React, { InputHTMLAttributes } from 'react';

interface RadioProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Radio: React.FC<RadioProps> = ({ label, name, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input
        id={label}
        name={name}
        type="radio"
        className="w-4 h-4 text-blue-600 border-gray-300 focus:ring focus:ring-blue-200"
        {...props}
      />
      <label htmlFor={label} className="ml-2 text-sm text-gray-700">
        {label}
      </label>
    </div>
  );
};

export default Radio;