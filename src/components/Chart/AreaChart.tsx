import React from 'react';
import { ResponsiveAreaBump } from '@nivo/bump';
import { ChartData } from '../../types';

interface AreaChartProps {
  data: { id: string; data: ChartData[] }[];
  width?: number;
  height?: number;
  onClick?: (data: ChartData) => void;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, width = 600, height = 400, onClick }) => {
  if (!data || data.length === 0) {
    return <div role="alert">No data available</div>;
  }

  return (
    <div style={{ height, width }} aria-label="Area chart displaying data">
      <ResponsiveAreaBump
        data={data}
        margin={{ top: 40, right: 100, bottom: 40, left: 60 }}
        spacing={8}
        colors={{ scheme: 'nivo' }}
        blendMode="multiply"
        borderColor={{ from: 'color', modifiers: [['darker', 0.8]] }}
        onClick={onClick}
      />
    </div>
  );
};

export default AreaChart;