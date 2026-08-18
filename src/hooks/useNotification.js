import { useState, useCallback } from 'react';

/**
 * A hook to manage toast notification state and auto-dismissal.
 */
const useNotification = () => {
  const [notification, setNotification] = useState(null);

  /**
   * Triggers a new notification.
   * @param {string} message - The text to display.
   * @param {string} type - 'success', 'error', or 'info'.
   * @param {number} duration - Time in ms before auto-closing.
   */
  const showNotification = useCallback((message, type = 'success', duration = 3000) => {
    // Clear existing notification first to reset timers
    setNotification(null);

    // Use a small timeout to allow the exit animation if needed, 
    // or just set the new one immediately.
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
