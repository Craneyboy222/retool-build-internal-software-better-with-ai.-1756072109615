import React from 'react';

interface StatsProps {
  label: string;
  value: number;
  trend?: 'up' | 'down';
}

export const Stats: React.FC<StatsProps> = ({ label, value, trend }) => {
  return (
    <div className="shadow rounded-lg p-4 bg-white w-full">
      <div className="flex items-center">
        <div className="flex-shrink-0">
          {trend === 'up' && <span className="text-green-500">↑</span>}
          {trend === 'down' && <span className="text-red-500">↓</span>}
        </div>
        <div className="w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-gray-500 truncate">
              {label}
            </dt>
            <dd>
              <div className="text-lg font-medium text-gray-900">
                {value}
              </div>
            </dd>
          </dl>
        </div>
      </div>
    </div>
  );
};
