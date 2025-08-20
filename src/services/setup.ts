// Importar os mock services baseado em variável de ambiente
const useMocks = import.meta.env.VITE_USE_MOCKS === 'true' || true; // Forçando uso de mocks para desenvolvimento

if (useMocks) {
  console.log('Using mock API services');
  // Importação imediata para evitar problemas de carregamento
  import('./mock').catch(err => {
    console.error('Failed to load mock services:', err);
  });
} else {
  console.log('Using real API services');
}
