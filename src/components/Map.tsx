import React from 'react';
import PropTypes from 'prop-types';

interface MapProps {
  latitude: number;
  longitude: number;
  zoom?: number;
  className?: string;
}

const Map: React.FC<MapProps> = ({ latitude, longitude, zoom = 8, className }) => {
  return (
    <div className={`map-container ${className}`} role="application" aria-label="Map">
      <p>Map Component - Latitude: {latitude}, Longitude: {longitude}, Zoom: {zoom}</p>
    </div>
  );
};

Map.propTypes = {
  latitude: PropTypes.number.isRequired,
  longitude: PropTypes.number.isRequired,
  zoom: PropTypes.number,
  className: PropTypes.string,
};

export default Map;
