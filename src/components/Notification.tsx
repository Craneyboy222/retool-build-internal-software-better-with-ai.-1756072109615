import React from 'react';

interface NotificationProps {
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'danger';
  onClose: () => void;
}

const Notification: React.FC<NotificationProps> = ({ title, message, type, onClose }) => {
  const typeClasses = {
    info: 'bg-blue-100 text-blue-800',
    success: 'bg-green-100 text-green-800',
    warning: 'bg-yellow-100 text-yellow-800',
    danger: 'bg-red-100 text-red-800',
  }[type];

  return (
    <div className={`p-4 rounded shadow-md ${typeClasses}`} role="alert">
      <strong>{title}</strong>
      <p>{message}</p>
      <button onClick={onClose} aria-label="Close notification">
        &times;
      </button>
    </div>
  );
};

export default Notification;
