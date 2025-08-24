import React from 'react';
import PropTypes from 'prop-types';

interface VideoProps {
  src: string;
  className?: string;
  controls?: boolean;
}

const Video: React.FC<VideoProps> = ({ src, className, controls = true }) => {
  return (
    <video src={src} controls={controls} className={`w-full h-auto ${className}`} aria-label="Video content">
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  className: PropTypes.string,
  controls: PropTypes.bool,
};

export default Video;
