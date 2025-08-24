import React, { useState } from 'react';

type AccordionProps = {
  title: string;
  content: React.ReactNode;
};

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border rounded-md mb-2">
      <button
        onClick={toggleAccordion}
        className="flex justify-between items-center w-full p-4 text-left text-gray-800 bg-gray-100 hover:bg-gray-200"
        aria-expanded={isOpen}
      >
        {title}
        <span>{isOpen ? '-' : '+'}</span>
      </button>
      {isOpen && <div className="p-4 bg-white">{content}</div>}
    </div>
  );
};

export default Accordion;