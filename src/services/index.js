import apiClient from './api.js'

export const productService = {
  // Buscar todos os produtos
  async getProducts(params = {}) {
    const response = await apiClient.get('/products', { params })
    return response.data
  },

  // Buscar produto por ID
  async getProductById(id) {
    const response = await apiClient.get(`/products/${id}`)
    return response.data
  },

  // Buscar produtos por categoria
  async getProductsByCategory(category, params = {}) {
    const response = await apiClient.get(`/products/category/${category}`, { params })
    return response.data
  },

  // Buscar produtos em destaque
  async getFeaturedProducts() {
    const response = await apiClient.get('/products/featured')
    return response.data
  },

  // Buscar produtos em promoção
  async getPromotionalProducts() {
    const response = await apiClient.get('/products/promotional')
    return response.data
  },

  // Buscar produtos por termo de pesquisa
  async searchProducts(query, params = {}) {
    const response = await apiClient.get('/products/search', { 
      params: { q: query, ...params } 
    })
    return response.data
  }
}

export const categoryService = {
  // Buscar todas as categorias
  async getCategories() {
    const response = await apiClient.get('/categories')
    return response.data
  },

  // Buscar categoria por ID
  async getCategoryById(id) {
    const response = await apiClient.get(`/categories/${id}`)
    return response.data
  }
}

export const orderService = {
  // Criar novo pedido
  async createOrder(orderData) {
    const response = await apiClient.post('/orders', orderData)
    return response.data
  },

  // Buscar pedidos do usuário
  async getUserOrders() {
    const response = await apiClient.get('/orders/user')
    return response.data
  },

  // Buscar pedido por ID
  async getOrderById(id) {
    const response = await apiClient.get(`/orders/${id}`)
    return response.data
  }
}

export const authService = {
  // Login
  async login(credentials) {
    const response = await apiClient.post('/auth/login', credentials)
    return response.data
  },

  // Registro
  async register(userData) {
    const response = await apiClient.post('/auth/register', userData)
    return response.data
  },

  // Logout
  async logout() {
    const response = await apiClient.post('/auth/logout')
    return response.data
  },

  // Refresh token
  async refreshToken() {
    const response = await apiClient.post('/auth/refresh')
    return response.data
  },

  // Recuperar senha
  async forgotPassword(email) {
    const response = await apiClient.post('/auth/forgot-password', { email })
    return response.data
  },

  // Redefinir senha
  async resetPassword(token, password) {
    const response = await apiClient.post('/auth/reset-password', { token, password })
    return response.data
  }
}
