import React from 'react';
import { Line } from 'react-chartjs-2';

interface LineChartProps {
  data: {
    labels: string[];
    datasets: Array<{
      label: string;
      data: number[];
      borderColor: string;
      backgroundColor: string;
    }>;
  };
}

export const LineChart: React.FC<LineChartProps> = ({ data }) => {
  return (
    <div className="bg-white shadow rounded-lg p-6">
      <Line data={data} options={{ maintainAspectRatio: false }} />
    </div>
  );
};
