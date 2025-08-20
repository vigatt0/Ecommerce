import MockAdapter from 'axios-mock-adapter';
import api from './api';
import products from '../data/products.json';

// Create a mock instance
const mock = new MockAdapter(api, { delayResponse: 500 });

// Mock endpoints
// Get all products
mock.onGet('/products').reply(200, products);

// Get a single product by ID
mock.onGet(/\/products\/\d+/).reply((config) => {
  const id = parseInt(config.url?.split('/').pop() || '0');
  const product = products.find(p => p.id === id);
  return product ? [200, product] : [404, { message: 'Product not found' }];
});

// Categories endpoint
const categories = [
  { id: 1, name: 'Óleos e Lubrificantes', slug: 'oleos-lubrificantes' },
  { id: 2, name: 'Filtros', slug: 'filtros' },
  { id: 3, name: 'Freios', slug: 'freios' },
  { id: 4, name: 'Suspensão', slug: 'suspensao' },
  { id: 5, name: 'Peças do Motor', slug: 'pecas-motor' },
  { id: 6, name: 'Elétrica', slug: 'eletrica' },
  { id: 7, name: 'Acessórios', slug: 'acessorios' }
];

mock.onGet('/categories').reply(200, categories);

// Auth endpoints
mock.onPost('/auth/login').reply((config) => {
  const { email, password } = JSON.parse(config.data);
  if (email === 'admin@example.com' && password === 'password') {
    return [200, {
      token: 'fake-jwt-token',
      user: {
        id: 1,
        name: 'Admin User',
        email: 'admin@example.com',
        role: 'admin'
      }
    }];
  }
  return [401, { message: 'Email ou senha inválidos' }];
});

export default mock;
