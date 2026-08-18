import { useState, useCallback } from 'react';

const useNotification = () => {
  const [notification, setNotification] = useState(null);
  const showNotification = useCallback((message, type = 'success', duration = 3000) => {
  
    setNotification(null);
    setTimeout(() => {
      setNotification({
        id: Date.now(),
        message,
        type,
        duration
      });
    }, 10);
  }, []);

  const clearNotification = useCallback(() => {
    setNotification(null);
  }, []);

  return {
    notification,
    showNotification,
    clearNotification
  };
};

export default useNotification;
