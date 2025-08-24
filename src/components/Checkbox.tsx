import React, { InputHTMLAttributes } from 'react';

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ label, name, ...props }) => {
  return (
    <div className="flex items-center mb-4">
      <input
        id={name}
        name={name}
        type="checkbox"
        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring focus:ring-blue-200"
        {...props}
      />
      <label htmlFor={name} className="ml-2 text-sm text-gray-700">
        {label}
      </label>
    </div>
  );
};

export default Checkbox;