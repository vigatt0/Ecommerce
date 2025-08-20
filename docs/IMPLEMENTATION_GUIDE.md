# 🚀 Guia de Implementação - Funcionalidades Pendentes

## 📋 Índice
- [Sistema de Autenticação](#sistema-de-autenticação)
- [Sistema de Checkout e Pagamentos](#sistema-de-checkout-e-pagamentos)
- [Painel Administrativo](#painel-administrativo)
- [Integrações com APIs Externas](#integrações-com-apis-externas)
- [Otimizações de Performance](#otimizações-de-performance)
- [SEO e Analytics](#seo-e-analytics)
- [PWA Implementation](#pwa-implementation)

---

## 🔐 Sistema de Autenticação

### **Status Atual:** 🟡 Estrutura criada, implementação pendente

### **Arquivos Relacionados:**
- `src/stores/auth.js` - Store básico criado
- `src/services/auth.js` - Serviços mock
- Páginas de auth não criadas

### **Implementação Necessária:**

#### **1. Páginas de Autenticação**

**Login.vue**
```vue
<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Entre na sua conta
        </h2>
      </div>
      <form @submit.prevent="handleLogin" class="mt-8 space-y-6">
        <div>
          <BaseInput
            v-model="form.email"
            type="email"
            label="Email"
            required
            :error="errors.email"
          />
        </div>
        <div>
          <BaseInput
            v-model="form.password"
            type="password"
            label="Senha"
            required
            :error="errors.password"
          />
        </div>
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <input
              id="remember-me"
              v-model="form.rememberMe"
              type="checkbox"
              class="h-4 w-4 text-primary-600"
            />
            <label for="remember-me" class="ml-2 text-sm text-gray-900">
              Lembrar de mim
            </label>
          </div>
          <router-link
            to="/forgot-password"
            class="text-sm text-primary-600 hover:text-primary-500"
          >
            Esqueceu a senha?
          </router-link>
        </div>
        <BaseButton
          type="submit"
          :loading="loading"
          class="w-full"
          size="lg"
        >
          Entrar
        </BaseButton>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth.js'
import { useNotification } from '@/composables/useNotification.js'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const router = useRouter()
const authStore = useAuthStore()
const { showError, showSuccess } = useNotification()

const loading = ref(false)
const form = ref({
  email: '',
  password: '',
  rememberMe: false
})
const errors = ref({})

const validateForm = () => {
  errors.value = {}
  
  if (!form.value.email) {
    errors.value.email = 'Email é obrigatório'
  } else if (!/\S+@\S+\.\S+/.test(form.value.email)) {
    errors.value.email = 'Email inválido'
  }
  
  if (!form.value.password) {
    errors.value.password = 'Senha é obrigatória'
  } else if (form.value.password.length < 6) {
    errors.value.password = 'Senha deve ter pelo menos 6 caracteres'
  }
  
  return Object.keys(errors.value).length === 0
}

const handleLogin = async () => {
  if (!validateForm()) return
  
  loading.value = true
  
  try {
    await authStore.login(form.value)
    showSuccess('Login realizado com sucesso!')
    router.push('/')
  } catch (error) {
    showError(error.message || 'Erro ao fazer login')
  } finally {
    loading.value = false
  }
}
</script>
```

**Register.vue**
```vue
<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="max-w-md w-full space-y-8">
      <div>
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900">
          Criar conta
        </h2>
      </div>
      <form @submit.prevent="handleRegister" class="mt-8 space-y-6">
        <div class="grid grid-cols-2 gap-4">
          <BaseInput
            v-model="form.firstName"
            label="Nome"
            required
            :error="errors.firstName"
          />
          <BaseInput
            v-model="form.lastName"
            label="Sobrenome"
            required
            :error="errors.lastName"
          />
        </div>
        <BaseInput
          v-model="form.email"
          type="email"
          label="Email"
          required
          :error="errors.email"
        />
        <BaseInput
          v-model="form.phone"
          label="Telefone"
          mask="(##) #####-####"
          :error="errors.phone"
        />
        <BaseInput
          v-model="form.password"
          type="password"
          label="Senha"
          required
          :error="errors.password"
        />
        <BaseInput
          v-model="form.confirmPassword"
          type="password"
          label="Confirmar Senha"
          required
          :error="errors.confirmPassword"
        />
        <div class="flex items-center">
          <input
            id="terms"
            v-model="form.acceptTerms"
            type="checkbox"
            required
            class="h-4 w-4 text-primary-600"
          />
          <label for="terms" class="ml-2 text-sm text-gray-900">
            Aceito os
            <router-link to="/terms" class="text-primary-600">
              Termos de Uso
            </router-link>
            e
            <router-link to="/privacy" class="text-primary-600">
              Política de Privacidade
            </router-link>
          </label>
        </div>
        <BaseButton
          type="submit"
          :loading="loading"
          class="w-full"
          size="lg"
        >
          Cadastrar
        </BaseButton>
      </form>
    </div>
  </div>
</template>

<script setup>
// Similar structure to Login.vue
// Add registration specific validation and logic
</script>
```

#### **2. Auth Store Completo**

```javascript
// stores/auth.js
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { authService } from '@/services/auth.js'

export const useAuthStore = defineStore('auth', () => {
  // State
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))
  const refreshToken = ref(localStorage.getItem('refreshToken'))
  const isLoading = ref(false)
  
  // Getters
  const isAuthenticated = computed(() => !!token.value && !!user.value)
  const userName = computed(() => user.value?.firstName || 'Usuário')
  const userEmail = computed(() => user.value?.email)
  const hasRole = computed(() => (role) => user.value?.roles?.includes(role))
  
  // Actions
  const login = async (credentials) => {
    isLoading.value = true
    
    try {
      const response = await authService.login(credentials)
      
      token.value = response.token
      refreshToken.value = response.refreshToken
      user.value = response.user
      
      // Persist tokens
      localStorage.setItem('token', response.token)
      localStorage.setItem('refreshToken', response.refreshToken)
      
      // Setup token refresh
      setupTokenRefresh()
      
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erro ao fazer login')
    } finally {
      isLoading.value = false
    }
  }
  
  const register = async (userData) => {
    isLoading.value = true
    
    try {
      const response = await authService.register(userData)
      
      // Auto login after registration
      await login({
        email: userData.email,
        password: userData.password
      })
      
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erro ao criar conta')
    } finally {
      isLoading.value = false
    }
  }
  
  const logout = async () => {
    try {
      if (token.value) {
        await authService.logout()
      }
    } catch (error) {
      console.error('Erro ao fazer logout:', error)
    } finally {
      // Clear state
      user.value = null
      token.value = null
      refreshToken.value = null
      
      // Clear storage
      localStorage.removeItem('token')
      localStorage.removeItem('refreshToken')
      
      // Clear other stores
      const cartStore = useCartStore()
      cartStore.clearCart()
    }
  }
  
  const fetchUser = async () => {
    if (!token.value) return
    
    try {
      const userData = await authService.getUser()
      user.value = userData
    } catch (error) {
      console.error('Erro ao buscar usuário:', error)
      logout()
    }
  }
  
  const updateProfile = async (profileData) => {
    isLoading.value = true
    
    try {
      const updatedUser = await authService.updateProfile(profileData)
      user.value = { ...user.value, ...updatedUser }
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erro ao atualizar perfil')
    } finally {
      isLoading.value = false
    }
  }
  
  const refreshAuthToken = async () => {
    if (!refreshToken.value) {
      logout()
      return
    }
    
    try {
      const response = await authService.refreshToken(refreshToken.value)
      token.value = response.token
      localStorage.setItem('token', response.token)
    } catch (error) {
      console.error('Erro ao renovar token:', error)
      logout()
    }
  }
  
  const setupTokenRefresh = () => {
    // Decode JWT to get expiration
    const payload = JSON.parse(atob(token.value.split('.')[1]))
    const expirationTime = payload.exp * 1000
    const currentTime = Date.now()
    const refreshTime = expirationTime - currentTime - 60000 // 1 minute before expiry
    
    if (refreshTime > 0) {
      setTimeout(() => {
        refreshAuthToken()
      }, refreshTime)
    }
  }
  
  // Initialize auth state
  const initializeAuth = async () => {
    if (token.value) {
      try {
        await fetchUser()
        setupTokenRefresh()
      } catch (error) {
        logout()
      }
    }
  }
  
  return {
    // State
    user: readonly(user),
    token: readonly(token),
    isLoading: readonly(isLoading),
    // Getters
    isAuthenticated,
    userName,
    userEmail,
    hasRole,
    // Actions
    login,
    register,
    logout,
    fetchUser,
    updateProfile,
    refreshAuthToken,
    initializeAuth
  }
})
```

#### **3. Auth Service**

```javascript
// services/auth.js
import { api } from './api.js'

class AuthService {
  async login(credentials) {
    const response = await api.post('/auth/login', {
      email: credentials.email,
      password: credentials.password,
      rememberMe: credentials.rememberMe
    })
    return response.data
  }
  
  async register(userData) {
    const response = await api.post('/auth/register', {
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      phone: userData.phone,
      password: userData.password
    })
    return response.data
  }
  
  async logout() {
    await api.post('/auth/logout')
  }
  
  async getUser() {
    const response = await api.get('/auth/me')
    return response.data
  }
  
  async updateProfile(profileData) {
    const response = await api.put('/auth/profile', profileData)
    return response.data
  }
  
  async refreshToken(refreshToken) {
    const response = await api.post('/auth/refresh', { refreshToken })
    return response.data
  }
  
  async forgotPassword(email) {
    const response = await api.post('/auth/forgot-password', { email })
    return response.data
  }
  
  async resetPassword(token, password) {
    const response = await api.post('/auth/reset-password', { token, password })
    return response.data
  }
}

export const authService = new AuthService()
```

### **Estimativa de Implementação:**
- **Tempo:** 3-4 dias
- **Prioridade:** Alta
- **Complexidade:** Média

---

## 💳 Sistema de Checkout e Pagamentos

### **Status Atual:** 🔴 Não implementado

### **Implementação Necessária:**

#### **1. Página de Checkout**

```vue
<!-- views/Checkout.vue -->
<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="grid lg:grid-cols-2 gap-8">
        <!-- Checkout Form -->
        <div class="space-y-6">
          <!-- Shipping Address -->
          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-semibold mb-4">Endereço de Entrega</h3>
            <div class="grid grid-cols-2 gap-4">
              <BaseInput v-model="form.firstName" label="Nome" required />
              <BaseInput v-model="form.lastName" label="Sobrenome" required />
            </div>
            <BaseInput v-model="form.email" type="email" label="Email" required />
            <BaseInput v-model="form.phone" label="Telefone" required />
            <BaseInput v-model="form.zipCode" label="CEP" @blur="fetchAddressByZip" required />
            <div class="grid grid-cols-3 gap-4">
              <BaseInput v-model="form.street" label="Rua" class="col-span-2" required />
              <BaseInput v-model="form.number" label="Número" required />
            </div>
            <BaseInput v-model="form.complement" label="Complemento" />
            <div class="grid grid-cols-2 gap-4">
              <BaseInput v-model="form.neighborhood" label="Bairro" required />
              <BaseInput v-model="form.city" label="Cidade" required />
            </div>
          </div>
          
          <!-- Shipping Method -->
          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-semibold mb-4">Forma de Entrega</h3>
            <div class="space-y-3">
              <label
                v-for="method in shippingMethods"
                :key="method.id"
                class="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50"
                :class="{ 'border-primary-500 bg-primary-50': selectedShipping === method.id }"
              >
                <input
                  v-model="selectedShipping"
                  :value="method.id"
                  type="radio"
                  class="mr-3"
                />
                <div class="flex-1">
                  <div class="font-medium">{{ method.name }}</div>
                  <div class="text-sm text-gray-600">{{ method.description }}</div>
                </div>
                <div class="font-semibold">
                  {{ formatCurrency(method.price) }}
                </div>
              </label>
            </div>
          </div>
          
          <!-- Payment Method -->
          <div class="bg-white p-6 rounded-lg shadow">
            <h3 class="text-lg font-semibold mb-4">Forma de Pagamento</h3>
            <div class="space-y-4">
              <!-- Credit Card -->
              <label class="flex items-center p-3 border rounded-lg cursor-pointer">
                <input
                  v-model="paymentMethod"
                  value="credit_card"
                  type="radio"
                  class="mr-3"
                />
                <div>Cartão de Crédito</div>
              </label>
              
              <div v-if="paymentMethod === 'credit_card'" class="pl-6 space-y-3">
                <BaseInput v-model="cardData.number" label="Número do Cartão" mask="#### #### #### ####" />
                <div class="grid grid-cols-2 gap-4">
                  <BaseInput v-model="cardData.expiry" label="Validade" mask="##/##" />
                  <BaseInput v-model="cardData.cvv" label="CVV" mask="###" />
                </div>
                <BaseInput v-model="cardData.name" label="Nome no Cartão" />
              </div>
              
              <!-- PIX -->
              <label class="flex items-center p-3 border rounded-lg cursor-pointer">
                <input
                  v-model="paymentMethod"
                  value="pix"
                  type="radio"
                  class="mr-3"
                />
                <div>PIX</div>
              </label>
              
              <!-- Boleto -->
              <label class="flex items-center p-3 border rounded-lg cursor-pointer">
                <input
                  v-model="paymentMethod"
                  value="boleto"
                  type="radio"
                  class="mr-3"
                />
                <div>Boleto Bancário</div>
              </label>
            </div>
          </div>
        </div>
        
        <!-- Order Summary -->
        <div class="bg-white p-6 rounded-lg shadow h-fit sticky top-4">
          <h3 class="text-lg font-semibold mb-4">Resumo do Pedido</h3>
          
          <!-- Items -->
          <div class="space-y-3 mb-4">
            <div
              v-for="item in cartStore.items"
              :key="item.id"
              class="flex items-center space-x-3"
            >
              <img :src="item.image" :alt="item.name" class="w-12 h-12 rounded" />
              <div class="flex-1">
                <div class="font-medium">{{ item.name }}</div>
                <div class="text-sm text-gray-600">Qtd: {{ item.quantity }}</div>
              </div>
              <div class="font-semibold">
                {{ formatCurrency(item.price * item.quantity) }}
              </div>
            </div>
          </div>
          
          <hr class="my-4" />
          
          <!-- Totals -->
          <div class="space-y-2">
            <div class="flex justify-between">
              <span>Subtotal</span>
              <span>{{ formatCurrency(subtotal) }}</span>
            </div>
            <div class="flex justify-between">
              <span>Frete</span>
              <span>{{ formatCurrency(shippingCost) }}</span>
            </div>
            <div v-if="discount > 0" class="flex justify-between text-green-600">
              <span>Desconto</span>
              <span>-{{ formatCurrency(discount) }}</span>
            </div>
            <hr />
            <div class="flex justify-between font-semibold text-lg">
              <span>Total</span>
              <span>{{ formatCurrency(total) }}</span>
            </div>
          </div>
          
          <BaseButton
            @click="processOrder"
            :loading="processing"
            class="w-full mt-6"
            size="lg"
          >
            Finalizar Pedido
          </BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '@/stores/cart.js'
import { useAuthStore } from '@/stores/auth.js'
import { orderService } from '@/services/orders.js'
import { shippingService } from '@/services/shipping.js'
import { paymentService } from '@/services/payments.js'

const router = useRouter()
const cartStore = useCartStore()
const authStore = useAuthStore()

const processing = ref(false)
const form = ref({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  zipCode: '',
  street: '',
  number: '',
  complement: '',
  neighborhood: '',
  city: '',
  state: ''
})

const selectedShipping = ref(null)
const paymentMethod = ref('credit_card')
const cardData = ref({
  number: '',
  expiry: '',
  cvv: '',
  name: ''
})

const shippingMethods = ref([])

// Computed
const subtotal = computed(() => cartStore.totalPrice)
const shippingCost = computed(() => {
  const method = shippingMethods.value.find(m => m.id === selectedShipping.value)
  return method?.price || 0
})
const discount = computed(() => 0) // Implement coupon logic
const total = computed(() => subtotal.value + shippingCost.value - discount.value)

// Methods
const fetchAddressByZip = async () => {
  if (form.value.zipCode.length === 8) {
    try {
      const address = await shippingService.getAddressByZip(form.value.zipCode)
      Object.assign(form.value, address)
      await calculateShipping()
    } catch (error) {
      console.error('Erro ao buscar CEP:', error)
    }
  }
}

const calculateShipping = async () => {
  try {
    const methods = await shippingService.calculateShipping({
      zipCode: form.value.zipCode,
      items: cartStore.items
    })
    shippingMethods.value = methods
    if (methods.length > 0) {
      selectedShipping.value = methods[0].id
    }
  } catch (error) {
    console.error('Erro ao calcular frete:', error)
  }
}

const processOrder = async () => {
  processing.value = true
  
  try {
    // Validate form
    if (!validateForm()) {
      return
    }
    
    // Create order
    const orderData = {
      items: cartStore.items,
      shipping: {
        method: selectedShipping.value,
        address: form.value
      },
      payment: {
        method: paymentMethod.value,
        data: paymentMethod.value === 'credit_card' ? cardData.value : null
      },
      totals: {
        subtotal: subtotal.value,
        shipping: shippingCost.value,
        discount: discount.value,
        total: total.value
      }
    }
    
    const order = await orderService.createOrder(orderData)
    
    // Process payment
    const paymentResult = await paymentService.processPayment(
      order.id,
      paymentMethod.value,
      paymentMethod.value === 'credit_card' ? cardData.value : null
    )
    
    // Clear cart
    cartStore.clearCart()
    
    // Redirect to success page
    router.push(`/pedido/${order.id}/sucesso`)
    
  } catch (error) {
    console.error('Erro ao processar pedido:', error)
    // Show error notification
  } finally {
    processing.value = false
  }
}

const validateForm = () => {
  // Implement validation logic
  return true
}

// Initialize
watch(() => form.value.zipCode, (newZip) => {
  if (newZip.length === 8) {
    fetchAddressByZip()
  }
})
</script>
```

#### **2. Integração com Gateway de Pagamento**

```javascript
// services/payments.js
class PaymentService {
  async processPayment(orderId, method, paymentData) {
    switch (method) {
      case 'credit_card':
        return this.processCreditCard(orderId, paymentData)
      case 'pix':
        return this.processPix(orderId)
      case 'boleto':
        return this.processBoleto(orderId)
      default:
        throw new Error('Método de pagamento não suportado')
    }
  }
  
  async processCreditCard(orderId, cardData) {
    // Mercado Pago integration
    const mp = new MercadoPago(import.meta.env.VITE_MERCADOPAGO_PUBLIC_KEY)
    
    const cardToken = await mp.createCardToken({
      cardNumber: cardData.number,
      cardExpirationMonth: cardData.expiry.split('/')[0],
      cardExpirationYear: '20' + cardData.expiry.split('/')[1],
      securityCode: cardData.cvv,
      cardholderName: cardData.name
    })
    
    const response = await api.post('/payments/credit-card', {
      orderId,
      cardToken: cardToken.id
    })
    
    return response.data
  }
  
  async processPix(orderId) {
    const response = await api.post('/payments/pix', { orderId })
    return response.data
  }
  
  async processBoleto(orderId) {
    const response = await api.post('/payments/boleto', { orderId })
    return response.data
  }
}

export const paymentService = new PaymentService()
```

#### **3. Cálculo de Frete**

```javascript
// services/shipping.js
class ShippingService {
  async getAddressByZip(zipCode) {
    // ViaCEP integration
    const response = await fetch(`https://viacep.com.br/ws/${zipCode}/json/`)
    const data = await response.json()
    
    if (data.erro) {
      throw new Error('CEP não encontrado')
    }
    
    return {
      street: data.logradouro,
      neighborhood: data.bairro,
      city: data.localidade,
      state: data.uf
    }
  }
  
  async calculateShipping({ zipCode, items }) {
    // Correios API integration
    const response = await api.post('/shipping/calculate', {
      zipCode,
      items: items.map(item => ({
        weight: item.weight || 1,
        dimensions: item.dimensions || { length: 20, width: 20, height: 5 },
        quantity: item.quantity
      }))
    })
    
    return response.data.methods
  }
}

export const shippingService = new ShippingService()
```

### **Estimativa de Implementação:**
- **Tempo:** 5-7 dias
- **Prioridade:** Alta
- **Complexidade:** Alta

---

## 📊 Painel Administrativo

### **Status Atual:** 🔴 Não implementado

### **Implementação Necessária:**

#### **1. Dashboard Administrativo**

```vue
<!-- views/admin/Dashboard.vue -->
<template>
  <div class="space-y-6">
    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div
        v-for="stat in stats"
        :key="stat.name"
        class="bg-white p-6 rounded-lg shadow"
      >
        <div class="flex items-center">
          <div class="flex-shrink-0">
            <component
              :is="stat.icon"
              class="h-8 w-8"
              :class="stat.color"
            />
          </div>
          <div class="ml-5 w-0 flex-1">
            <dl>
              <dt class="text-sm font-medium text-gray-500">
                {{ stat.name }}
              </dt>
              <dd class="text-lg font-semibold text-gray-900">
                {{ stat.value }}
              </dd>
              <dd
                class="text-sm"
                :class="stat.changeType === 'increase' ? 'text-green-600' : 'text-red-600'"
              >
                {{ stat.change }}
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Charts Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Sales Chart -->
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold mb-4">Vendas dos Últimos 7 Dias</h3>
        <canvas ref="salesChart"></canvas>
      </div>
      
      <!-- Top Products -->
      <div class="bg-white p-6 rounded-lg shadow">
        <h3 class="text-lg font-semibold mb-4">Produtos Mais Vendidos</h3>
        <div class="space-y-3">
          <div
            v-for="product in topProducts"
            :key="product.id"
            class="flex items-center justify-between"
          >
            <div class="flex items-center space-x-3">
              <img
                :src="product.image"
                :alt="product.name"
                class="w-10 h-10 rounded"
              />
              <div>
                <div class="font-medium">{{ product.name }}</div>
                <div class="text-sm text-gray-600">{{ product.sales }} vendas</div>
              </div>
            </div>
            <div class="text-green-600 font-semibold">
              {{ formatCurrency(product.revenue) }}
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Recent Orders -->
    <div class="bg-white rounded-lg shadow">
      <div class="px-6 py-4 border-b border-gray-200">
        <h3 class="text-lg font-semibold">Pedidos Recentes</h3>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Pedido
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Cliente
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Data
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Total
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Ações
              </th>
            </tr>
          </thead>
          <tbody class="divide-y divide-gray-200">
            <tr v-for="order in recentOrders" :key="order.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                #{{ order.id }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ order.customer.name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatDate(order.createdAt) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 py-1 text-xs rounded-full"
                  :class="getStatusClass(order.status)"
                >
                  {{ getStatusText(order.status) }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ formatCurrency(order.total) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <router-link
                  :to="`/admin/orders/${order.id}`"
                  class="text-primary-600 hover:text-primary-500"
                >
                  Ver detalhes
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Chart, registerables } from 'chart.js'
import { adminService } from '@/services/admin.js'
import {
  CurrencyDollarIcon,
  ShoppingBagIcon,
  UsersIcon,
  TruckIcon
} from '@heroicons/vue/24/outline'

Chart.register(...registerables)

const salesChart = ref(null)
const stats = ref([])
const topProducts = ref([])
const recentOrders = ref([])

const fetchDashboardData = async () => {
  try {
    const data = await adminService.getDashboardData()
    
    stats.value = [
      {
        name: 'Vendas Hoje',
        value: formatCurrency(data.todaySales),
        change: `+${data.todaySalesChange}%`,
        changeType: 'increase',
        icon: CurrencyDollarIcon,
        color: 'text-green-600'
      },
      {
        name: 'Pedidos Hoje',
        value: data.todayOrders,
        change: `+${data.todayOrdersChange}%`,
        changeType: 'increase',
        icon: ShoppingBagIcon,
        color: 'text-blue-600'
      },
      {
        name: 'Novos Clientes',
        value: data.newCustomers,
        change: `+${data.newCustomersChange}%`,
        changeType: 'increase',
        icon: UsersIcon,
        color: 'text-purple-600'
      },
      {
        name: 'Entregas Pendentes',
        value: data.pendingDeliveries,
        change: `-${data.pendingDeliveriesChange}%`,
        changeType: 'decrease',
        icon: TruckIcon,
        color: 'text-orange-600'
      }
    ]
    
    topProducts.value = data.topProducts
    recentOrders.value = data.recentOrders
    
    // Create sales chart
    createSalesChart(data.salesData)
    
  } catch (error) {
    console.error('Erro ao carregar dados do dashboard:', error)
  }
}

const createSalesChart = (salesData) => {
  const ctx = salesChart.value.getContext('2d')
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: salesData.labels,
      datasets: [{
        label: 'Vendas',
        data: salesData.values,
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4
      }]
    },
    options: {
      responsive: true,
      plugins: {
        legend: {
          display: false
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: function(value) {
              return formatCurrency(value)
            }
          }
        }
      }
    }
  })
}

onMounted(() => {
  fetchDashboardData()
})
</script>
```

#### **2. Gestão de Produtos**

```vue
<!-- views/admin/Products.vue -->
<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex justify-between items-center">
      <h1 class="text-2xl font-bold">Gestão de Produtos</h1>
      <BaseButton @click="showProductModal = true">
        Novo Produto
      </BaseButton>
    </div>
    
    <!-- Filters -->
    <div class="bg-white p-4 rounded-lg shadow flex space-x-4">
      <BaseInput
        v-model="filters.search"
        placeholder="Buscar produtos..."
        class="flex-1"
      />
      <select
        v-model="filters.category"
        class="border border-gray-300 rounded-md px-3 py-2"
      >
        <option value="">Todas as categorias</option>
        <option
          v-for="category in categories"
          :key="category.id"
          :value="category.id"
        >
          {{ category.name }}
        </option>
      </select>
      <select
        v-model="filters.status"
        class="border border-gray-300 rounded-md px-3 py-2"
      >
        <option value="">Todos os status</option>
        <option value="active">Ativo</option>
        <option value="inactive">Inativo</option>
      </select>
    </div>
    
    <!-- Products Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="w-full">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Produto
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Categoria
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Preço
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Estoque
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Status
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
              Ações
            </th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-200">
          <tr v-for="product in filteredProducts" :key="product.id">
            <td class="px-6 py-4">
              <div class="flex items-center space-x-3">
                <img
                  :src="product.image"
                  :alt="product.name"
                  class="w-12 h-12 rounded object-cover"
                />
                <div>
                  <div class="font-medium">{{ product.name }}</div>
                  <div class="text-sm text-gray-600">{{ product.sku }}</div>
                </div>
              </div>
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              {{ product.category.name }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              {{ formatCurrency(product.price) }}
            </td>
            <td class="px-6 py-4 text-sm text-gray-900">
              <span :class="product.stock <= 10 ? 'text-red-600' : ''">
                {{ product.stock }}
              </span>
            </td>
            <td class="px-6 py-4">
              <span
                class="px-2 py-1 text-xs rounded-full"
                :class="product.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'"
              >
                {{ product.status === 'active' ? 'Ativo' : 'Inativo' }}
              </span>
            </td>
            <td class="px-6 py-4 text-sm space-x-2">
              <button
                @click="editProduct(product)"
                class="text-blue-600 hover:text-blue-500"
              >
                Editar
              </button>
              <button
                @click="deleteProduct(product.id)"
                class="text-red-600 hover:text-red-500"
              >
                Excluir
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <!-- Pagination -->
    <div class="flex justify-between items-center">
      <div class="text-sm text-gray-700">
        Mostrando {{ (currentPage - 1) * perPage + 1 }} a {{ Math.min(currentPage * perPage, totalProducts) }} de {{ totalProducts }} produtos
      </div>
      <div class="flex space-x-2">
        <BaseButton
          v-for="page in visiblePages"
          :key="page"
          :variant="page === currentPage ? 'primary' : 'outline'"
          size="sm"
          @click="currentPage = page"
        >
          {{ page }}
        </BaseButton>
      </div>
    </div>
  </div>
  
  <!-- Product Modal -->
  <ProductModal
    v-if="showProductModal"
    :product="selectedProduct"
    @close="closeProductModal"
    @save="saveProduct"
  />
</template>

<script setup>
// Implementation similar to products listing
// Add CRUD operations, filtering, pagination
</script>
```

### **Estimativa de Implementação:**
- **Tempo:** 7-10 dias
- **Prioridade:** Média
- **Complexidade:** Alta

---

## 🔌 Integrações com APIs Externas

### **APIs Recomendadas:**

#### **1. Pagamentos**
- **Mercado Pago**: PIX, cartão, boleto
- **PagSeguro**: Checkout transparente
- **Stripe**: Cartões internacionais

#### **2. Frete e Logística**
- **Correios**: Cálculo de frete oficial
- **Melhor Envio**: Múltiplas transportadoras
- **Kangu**: Logística integrada

#### **3. Endereçamento**
- **ViaCEP**: Busca de endereço por CEP
- **Google Maps**: Geocoding e mapas

#### **4. Analytics**
- **Google Analytics 4**: Métricas detalhadas
- **Facebook Pixel**: Remarketing
- **Hotjar**: Heatmaps e gravações

#### **5. Comunicação**
- **SendGrid**: Envio de emails
- **Twilio**: SMS e WhatsApp
- **Firebase**: Push notifications

### **Estimativa de Implementação:**
- **Tempo:** 3-5 dias por integração
- **Prioridade:** Variável
- **Complexidade:** Média

---

## ⚡ Otimizações de Performance

### **Implementações Pendentes:**

#### **1. PWA (Progressive Web App)**

```javascript
// public/sw.js - Service Worker
const CACHE_NAME = 'lubriband-v1'
const urlsToCache = [
  '/',
  '/static/css/main.css',
  '/static/js/main.js',
  '/static/media/logo.png'
]

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  )
})

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        if (response) {
          return response
        }
        return fetch(event.request)
      })
  )
})
```

```json
// public/manifest.json
{
  "name": "LubriBand - Manutenção Automotiva",
  "short_name": "LubriBand",
  "description": "Especialistas em manutenção automotiva",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#1a1a1a",
  "theme_color": "#3b82f6",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

#### **2. Image Optimization**

```javascript
// utils/imageOptimizer.js
export class ImageOptimizer {
  static generateSrcSet(imagePath, sizes = [400, 800, 1200]) {
    return sizes.map(size => 
      `${imagePath}?w=${size}&q=80 ${size}w`
    ).join(', ')
  }
  
  static generateSizes(breakpoints = ['(max-width: 640px) 100vw', '50vw']) {
    return breakpoints.join(', ')
  }
  
  static async loadWebP(imagePath) {
    const supportsWebP = await this.checkWebPSupport()
    const extension = supportsWebP ? '.webp' : '.jpg'
    return imagePath.replace(/\.[^.]+$/, extension)
  }
  
  static checkWebPSupport() {
    return new Promise((resolve) => {
      const webP = new Image()
      webP.onload = webP.onerror = () => {
        resolve(webP.height === 2)
      }
      webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA'
    })
  }
}

// Component usage
<img
  :src="optimizedImage"
  :srcset="ImageOptimizer.generateSrcSet(product.image)"
  :sizes="ImageOptimizer.generateSizes()"
  :alt="product.name"
  loading="lazy"
/>
```

#### **3. Bundle Optimization**

```javascript
// vite.config.js
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor': ['vue', 'vue-router', 'pinia'],
          'ui': ['@headlessui/vue', '@heroicons/vue'],
          'utils': ['axios', 'vue-toastification']
        }
      }
    },
    chunkSizeWarningLimit: 1000
  },
  plugins: [
    vue(),
    // Image optimization
    {
      name: 'imagemin',
      apply: 'build',
      generateBundle() {
        // Compress images during build
      }
    }
  ]
})
```

### **Estimativa de Implementação:**
- **Tempo:** 2-3 dias
- **Prioridade:** Média
- **Complexidade:** Média

---

## 📈 SEO e Analytics

### **Implementações Pendentes:**

#### **1. Meta Tags Dinâmicas**

```javascript
// composables/useSEO.js
export function useSEO() {
  const setTitle = (title) => {
    document.title = title
  }
  
  const setMeta = (name, content) => {
    let meta = document.querySelector(`meta[name="${name}"]`)
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = name
      document.head.appendChild(meta)
    }
    meta.content = content
  }
  
  const setOGMeta = (property, content) => {
    let meta = document.querySelector(`meta[property="${property}"]`)
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('property', property)
      document.head.appendChild(meta)
    }
    meta.content = content
  }
  
  const setProductSEO = (product) => {
    setTitle(`${product.name} - LubriBand`)
    setMeta('description', product.description)
    setMeta('keywords', product.keywords?.join(', '))
    
    setOGMeta('og:title', product.name)
    setOGMeta('og:description', product.description)
    setOGMeta('og:image', product.image)
    setOGMeta('og:type', 'product')
    setOGMeta('product:price:amount', product.price)
    setOGMeta('product:price:currency', 'BRL')
  }
  
  const setPageSEO = ({ title, description, keywords, image }) => {
    setTitle(title)
    setMeta('description', description)
    if (keywords) setMeta('keywords', keywords.join(', '))
    
    setOGMeta('og:title', title)
    setOGMeta('og:description', description)
    if (image) setOGMeta('og:image', image)
  }
  
  return {
    setTitle,
    setMeta,
    setOGMeta,
    setProductSEO,
    setPageSEO
  }
}
```

#### **2. Structured Data (JSON-LD)**

```javascript
// utils/structuredData.js
export class StructuredData {
  static generateProductSchema(product) {
    return {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.image,
      sku: product.sku,
      brand: {
        '@type': 'Brand',
        name: product.brand
      },
      offers: {
        '@type': 'Offer',
        price: product.price,
        priceCurrency: 'BRL',
        availability: product.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        seller: {
          '@type': 'Organization',
          name: 'LubriBand'
        }
      },
      aggregateRating: product.rating ? {
        '@type': 'AggregateRating',
        ratingValue: product.rating,
        reviewCount: product.reviewCount
      } : undefined
    }
  }
  
  static generateOrganizationSchema() {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'LubriBand',
      description: 'Especialistas em manutenção automotiva',
      url: 'https://lubriband.com.br',
      logo: 'https://lubriband.com.br/logo.png',
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+55-11-99999-9999',
        contactType: 'customer service'
      },
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Rua das Peças, 123',
        addressLocality: 'São Paulo',
        addressRegion: 'SP',
        postalCode: '01234-567',
        addressCountry: 'BR'
      }
    }
  }
  
  static injectSchema(schema) {
    const script = document.createElement('script')
    script.type = 'application/ld+json'
    script.text = JSON.stringify(schema)
    document.head.appendChild(script)
  }
}
```

### **Estimativa de Implementação:**
- **Tempo:** 2-3 dias
- **Prioridade:** Alta
- **Complexidade:** Baixa

---

## 🚀 Próximos Passos Recomendados

### **Fase 1 - MVP (2-3 semanas)**
1. ✅ Finalizar sistema de contato via WhatsApp
2. ✅ Implementar busca funcional
3. ✅ Otimizar para mobile
4. ✅ Configurar analytics básico

### **Fase 2 - E-commerce (4-6 semanas)**
1. 🔄 Sistema de autenticação completo
2. 🔄 Checkout e pagamentos
3. 🔄 Painel administrativo básico
4. 🔄 Integração com APIs externas

### **Fase 3 - Otimização (2-3 semanas)**
1. 🔄 PWA implementation
2. 🔄 SEO avançado
3. 🔄 Performance optimization
4. 🔄 Analytics avançado

### **Estimativa Total:**
- **Tempo:** 8-12 semanas
- **Orçamento sugerido:** R$ 50.000 - R$ 80.000
- **Equipe recomendada:** 2-3 desenvolvedores

---

Esta documentação fornece um roadmap detalhado para completar todas as funcionalidades pendentes do projeto LubriBand. Cada seção inclui exemplos de código, estimativas de tempo e priorização para facilitar o planejamento da implementação.
