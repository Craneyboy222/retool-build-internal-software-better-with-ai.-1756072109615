import React from 'react';

interface IconProps {
  name: string;
  size?: number;
}

const Icon: React.FC<IconProps> = ({ name, size = 24 }) => (
  <span className={`icon-${name}`} style={{ fontSize: size }} aria-hidden="true">
    <svg className="fill-current" width={size} height={size} role="img">
      {/* SVG paths based on the icon name would go here */}
    </svg>
  </span>
);

export default Icon;
