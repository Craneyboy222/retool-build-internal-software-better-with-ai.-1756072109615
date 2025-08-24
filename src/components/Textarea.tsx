import React, { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  name: string;
}

const Textarea: React.FC<TextareaProps> = ({ label, name, ...props }) => {
  return (
    <div className="flex flex-col mb-4">
      <label htmlFor={name} className="mb-2 text-sm font-bold text-gray-700">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        className="px-3 py-2 border rounded shadow appearance-none focus:outline-none focus:ring focus:border-blue-300"
        {...props}
      ></textarea>
    </div>
  );
};

export default Textarea;