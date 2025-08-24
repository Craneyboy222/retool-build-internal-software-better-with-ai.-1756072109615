import React from 'react';

interface GalleryProps {
  images: string[];
}

const Gallery: React.FC<GalleryProps> = ({ images }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      {images.map((image, index) => (
        <img key={index} src={image} alt={`Gallery image ${index}`} className="w-full h-auto rounded-md" />
      ))}
    </div>
  );
};

export default Gallery;