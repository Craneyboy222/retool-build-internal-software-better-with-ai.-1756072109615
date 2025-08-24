import React from 'react';

type CardProps = {
  title: string;
  description: string;
};

const Card: React.FC<CardProps> = ({ title, description }) => {
  return (
    <div className="border rounded shadow-md p-4">
      <h3 className="text-lg font-bold">{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default Card;