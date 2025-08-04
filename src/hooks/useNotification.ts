import { useState, useCallback } from 'react';
import { NotificationData } from '../types/api';

export const useNotification = () => {
  const [notifications, setNotifications] = useState<NotificationData[]>([]);

  const addNotification = useCallback((
    type: 'success' | 'error',
    message: string,
    options?: { autoClose?: boolean; duration?: number }
  ) => {
    const notification: NotificationData = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      type,
      message,
      autoClose: options?.autoClose !== false,
      duration: options?.duration || 5000
    };

    setNotifications(prev => [...prev, notification]);

    if (notification.autoClose) {
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== notification.id));
      }, notification.duration);
    }
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const showSuccess = useCallback((message: string, options?: { autoClose?: boolean; duration?: number }) => {
    addNotification('success', message, options);
  }, [addNotification]);

  const showError = useCallback((message: string, options?: { autoClose?: boolean; duration?: number }) => {
    addNotification('error', message, options);
  }, [addNotification]);

  return {
    notifications,
    addNotification,
    removeNotification,
    clearNotifications,
    showSuccess,
    showError
  };
};