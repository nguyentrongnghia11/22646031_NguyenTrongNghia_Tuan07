import React from 'react';
import '../styles/Notification.css';

export const Notification = ({ message, type }) => {
  if (!message) return null;

  return (
    <div className={`notification notification-${type}`}>
      <span>{message}</span>
    </div>
  );
};
