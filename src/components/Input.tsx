import React, { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
}

const Input: React.FC<InputProps> = ({ label, name, ...props }) => {
  return (
    <div className="flex flex-col mb-4">
      <label htmlFor={name} className="mb-2 text-sm font-bold text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        className="px-3 py-2 border rounded shadow appearance-none focus:outline-none focus:ring focus:border-blue-300"
        {...props}
      />
    </div>
  );
};

export default Input;