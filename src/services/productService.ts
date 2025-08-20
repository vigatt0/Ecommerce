import api from './api';
import type { Product } from '../types/Product';

export const productService = {
  // Get all products with optional filter
  async getAll(filters = {}) {
    try {
      const response = await api.get('/products', { params: filters });
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  },

  // Get a product by ID
  async getById(id: number) {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching product ${id}:`, error);
      throw error;
    }
  },

  // Get products by category
  async getByCategory(categorySlug: string) {
    try {
      const response = await api.get('/products', {
        params: { category: categorySlug }
      });
      return response.data;
    } catch (error) {
      console.error(`Error fetching products in category ${categorySlug}:`, error);
      throw error;
    }
  },

  // Search products
  async search(query: string) {
    try {
      const response = await api.get('/products/search', {
        params: { q: query }
      });
      return response.data;
    } catch (error) {
      console.error(`Error searching products with query ${query}:`, error);
      throw error;
    }
  }
};
