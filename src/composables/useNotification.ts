import { useToast } from 'vue-toastification';
import type { UseNotification } from '../types/Notification';

export function useNotification(): UseNotification {
  const toast = useToast();

  const showSuccess = (message: string, options = {}) => {
    toast.success(message, options);
  };

  const showError = (message: string, options = {}) => {
    toast.error(message, options);
  };

  const showInfo = (message: string, options = {}) => {
    toast.info(message, options);
  };

  const showWarning = (message: string, options = {}) => {
    toast.warning(message, options);
  };

  return {
    showSuccess,
    showError,
    showInfo,
    showWarning
  };
}
