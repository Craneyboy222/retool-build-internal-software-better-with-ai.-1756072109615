import { useEffect } from 'react';

export const useNotification = (title: string, options?: NotificationOptions) => {
  useEffect(() => {
    if (!('Notification' in window)) {
      console.error('This browser does not support desktop notification');
      return;
    }
    if (Notification.permission === 'granted') {
      new Notification(title, options);
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then((permission) => {
        if (permission === 'granted') {
          new Notification(title, options);
        }
      });
    }
  }, [title, options]);
};