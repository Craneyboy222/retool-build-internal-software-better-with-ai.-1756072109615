import React, { useRef } from 'react';
import PropTypes from 'prop-types';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  className?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, className }) => {
  const fileInput = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
      onFileSelect(event.target.files[0]);
    }
  };

  return (
    <div className={`file-upload ${className}`} aria-label="File Upload">
      <input type="file" ref={fileInput} onChange={handleFileChange} className="hidden" />
      <button onClick={() => fileInput.current?.click()} className="p-2 bg-blue-500 text-white rounded hover:bg-blue-700">Upload File</button>
    </div>
  );
};

FileUpload.propTypes = {
  onFileSelect: PropTypes.func.isRequired,
  className: PropTypes.string,
};

export default FileUpload;
