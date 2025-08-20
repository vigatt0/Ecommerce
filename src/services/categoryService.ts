import api from './api';
import type { Product } from '../types/Product';
import type { Category } from '../types/Product';

export const categoryService = {
  // Get all categories
  async getAll(): Promise<Category[]> {
    try {
      const response = await api.get('/categories');
      return response.data;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  },

  // Get a category by slug
  async getBySlug(slug: string): Promise<Category> {
    try {
      const response = await api.get(`/categories/${slug}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching category ${slug}:`, error);
      throw error;
    }
  }
};
