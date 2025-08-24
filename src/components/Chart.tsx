import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import PropTypes from 'prop-types';

ChartJS.register(ArcElement, Tooltip, Legend);

interface ChartProps {
  data: any;
  options?: any;
  className?: string;
}

const Chart: React.FC<ChartProps> = ({ data, options, className }) => {
  return (
    <div className={`chart-container ${className}`} aria-label="Chart">
      <Pie data={data} options={options} />
    </div>
  );
};

Chart.propTypes = {
  data: PropTypes.object.isRequired,
  options: PropTypes.object,
  className: PropTypes.string,
};

export default Chart;
