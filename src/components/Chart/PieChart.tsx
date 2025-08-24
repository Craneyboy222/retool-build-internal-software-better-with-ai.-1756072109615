import React from 'react';
import { ResponsivePie } from '@nivo/pie';
import { ChartData } from '../../types';

interface PieChartProps {
  data: ChartData[];
  width?: number;
  height?: number;
  onClick?: (data: ChartData) => void;
}

const PieChart: React.FC<PieChartProps> = ({ data, width = 400, height = 400, onClick }) => {
  if (!data || data.length === 0) {
    return <div role="alert">No data available</div>;
  }

  return (
    <div style={{ height, width }} aria-label="Pie chart displaying data">
      <ResponsivePie
        data={data}
        margin={{ top: 40, right: 80, bottom: 80, left: 80 }}
        innerRadius={0.5}
        padAngle={0.7}
        cornerRadius={3}
        activeOuterRadiusOffset={8}
        borderWidth={1}
        borderColor={{ from: 'color', modifiers: [['darker', 0.2]] }}
        arcLinkLabelsSkipAngle={10}
        arcLinkLabelsTextColor="#333333"
        arcLinkLabelsThickness={2}
        arcLinkLabelsColor={{ from: 'color' }}
        arcLabelsSkipAngle={10}
        arcLabelsTextColor={{ from: 'color', modifiers: [['darker', 2]] }}
        onClick={onClick}
      />
    </div>
  );
};

export default PieChart;