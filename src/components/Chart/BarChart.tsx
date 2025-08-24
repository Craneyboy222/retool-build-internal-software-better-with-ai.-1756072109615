import React from 'react';
import { Bar } from 'react-chartjs-2';

interface BarChartProps {
  data: {
    labels: string[];
    datasets: Array<{
      label: string;
      data: number[];
      backgroundColor: string[];
    }>;
  };
}

export const BarChart: React.FC<BarChartProps> = ({ data }) => {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <Bar data={data} options={{ maintainAspectRatio: false }} />
    </div>
  );
};
