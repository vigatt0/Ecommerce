// Importar os mock services baseado em variável de ambiente
const useMocks = import.meta.env.VITE_USE_MOCKS === 'true';

if (useMocks) {
  console.log('Using mock API services');
  import('./mock');
} else {
  console.log('Using real API services');
}
