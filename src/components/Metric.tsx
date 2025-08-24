import React from 'react';

interface MetricProps {
  title: string;
  value: number;
}

export const Metric: React.FC<MetricProps> = ({ title, value }) => {
  return (
    <div className="bg-white shadow rounded-lg p-5">
      <dt className="text-sm font-medium text-gray-500 truncate">
        {title}
      </dt>
      <dd className="mt-1 text-3xl font-semibold text-gray-900">
        {value}
      </dd>
    </div>
  );
};
