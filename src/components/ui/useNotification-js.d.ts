declare module '../../composables/useNotification.js' {
  export function useNotification(): {
    showSuccess: (message: string) => void;
    showError: (message: string) => void;
  };
}
