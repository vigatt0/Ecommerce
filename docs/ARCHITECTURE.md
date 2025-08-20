# 🏗️ Arquitetura e Estrutura do Projeto

## 📋 Índice
- [Visão Geral da Arquitetura](#visão-geral-da-arquitetura)
- [Padrões Arquiteturais](#padrões-arquiteturais)
- [Estrutura de Pastas Detalhada](#estrutura-de-pastas-detalhada)
- [Fluxo de Dados](#fluxo-de-dados)
- [Gerenciamento de Estado](#gerenciamento-de-estado)
- [Roteamento](#roteamento)
- [Composables](#composables)

---

## 🎯 Visão Geral da Arquitetura

O projeto LubriBand foi desenvolvido seguindo os princípios de **Clean Architecture** adaptados para Vue.js, garantindo:

- **Separação de responsabilidades**
- **Baixo acoplamento**
- **Alta coesão**
- **Facilidade de manutenção**
- **Testabilidade**
- **Escalabilidade**

### Diagrama da Arquitetura

```
┌─────────────────────────────────────────────────────────────┐
│                        PRESENTATION LAYER                   │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │     Views       │  │   Components    │  │   Router     │ │
│  │   (Pages)       │  │   (UI Parts)    │  │ (Navigation) │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                      BUSINESS LOGIC LAYER                   │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │     Stores      │  │   Composables   │  │   Utilities  │ │
│  │   (Pinia)       │  │ (Reusable Logic)│  │  (Helpers)   │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                       DATA ACCESS LAYER                     │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │    Services     │  │   API Client    │  │  Interceptors│ │
│  │ (Business API)  │  │   (Axios)       │  │   (Auth)     │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
┌─────────────────────────────────────────────────────────────┐
│                        EXTERNAL LAYER                       │
│  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │
│  │   REST APIs     │  │  Third Party    │  │   Browser    │ │
│  │   (Backend)     │  │   Services      │  │     APIs     │ │
│  └─────────────────┘  └─────────────────┘  └──────────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Padrões Arquiteturais

### 1. **MVVM (Model-View-ViewModel)**

**Model**: Stores (Pinia) + Services
**View**: Vue Templates
**ViewModel**: Vue Components com Composition API

```javascript
// Exemplo de ViewModel (Component)
<script setup>
import { computed } from 'vue'
import { useCartStore } from '@/stores/cart.js' // Model

const cartStore = useCartStore() // Model

// ViewModel Logic
const cartItemCount = computed(() => cartStore.itemCount)
const addToCart = (product) => cartStore.addItem(product)
</script>

<template>
  <!-- View -->
  <div>{{ cartItemCount }} itens</div>
  <button @click="addToCart(product)">Adicionar</button>
</template>
```

### 2. **Repository Pattern**

```javascript
// services/productService.js
class ProductService {
  constructor(apiClient) {
    this.api = apiClient
  }

  async getProducts(filters = {}) {
    const response = await this.api.get('/products', { params: filters })
    return response.data
  }

  async getProduct(id) {
    const response = await this.api.get(`/products/${id}`)
    return response.data
  }
}

export const productService = new ProductService(api)
```

### 3. **Composition Pattern**

```javascript
// composables/useProducts.js
export function useProducts() {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchProducts = async (filters) => {
    loading.value = true
    try {
      products.value = await productService.getProducts(filters)
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }

  return {
    products: readonly(products),
    loading: readonly(loading),
    error: readonly(error),
    fetchProducts
  }
}
```

---

## 📁 Estrutura de Pastas Detalhada

```
src/
├── 📁 assets/                    # Assets estáticos
│   ├── 🖼️ images/              # Imagens do projeto
│   ├── 🎨 icons/               # Ícones customizados
│   └── 📄 fonts/               # Fontes customizadas
│
├── 📁 components/               # Componentes reutilizáveis
│   ├── 📁 layout/              # Componentes de layout
│   │   ├── AppHeader.vue       # Cabeçalho global
│   │   ├── AppFooter.vue       # Rodapé global
│   │   ├── AppNavigation.vue   # Navegação principal
│   │   └── CartSlideOver.vue   # Carrinho lateral
│   │
│   ├── 📁 ui/                  # Componentes de UI base
│   │   ├── BaseButton.vue      # Botão reutilizável
│   │   ├── BaseInput.vue       # Input reutilizável
│   │   ├── BaseModal.vue       # Modal reutilizável
│   │   ├── ProductCard.vue     # Card de produto
│   │   └── LoadingSpinner.vue  # Spinner de loading
│   │
│   └── 📁 features/            # Componentes específicos
│       ├── ProductGallery.vue  # Galeria de produtos
│       ├── ReviewsList.vue     # Lista de avaliações
│       └── ContactForm.vue     # Formulário de contato
│
├── 📁 composables/             # Lógica reutilizável
│   ├── useAuth.js             # Autenticação
│   ├── useCart.js             # Carrinho de compras
│   ├── useProducts.js         # Produtos
│   ├── useLoading.js          # Estados de loading
│   ├── useNotification.js     # Notificações
│   ├── useLocalStorage.js     # Local storage
│   └── useResponsive.js       # Responsividade
│
├── 📁 stores/                  # Estado global (Pinia)
│   ├── auth.js                # Store de autenticação
│   ├── cart.js                # Store do carrinho
│   ├── products.js            # Store de produtos
│   ├── notifications.js       # Store de notificações
│   └── index.js               # Configuração Pinia
│
├── 📁 services/                # Camada de serviços
│   ├── api.js                 # Cliente HTTP base
│   ├── auth.js                # Serviços de auth
│   ├── products.js            # Serviços de produtos
│   ├── orders.js              # Serviços de pedidos
│   ├── payments.js            # Serviços de pagamento
│   └── index.js               # Exportações
│
├── 📁 router/                  # Configuração de rotas
│   ├── index.js               # Rotas principais
│   ├── guards.js              # Guards de navegação
│   └── routes/                # Rotas organizadas
│       ├── auth.js            # Rotas de auth
│       ├── products.js        # Rotas de produtos
│       └── admin.js           # Rotas de admin
│
├── 📁 views/                   # Páginas da aplicação
│   ├── Home.vue               # Página inicial
│   ├── Products.vue           # Listagem de produtos
│   ├── ProductDetail.vue      # Detalhes do produto
│   ├── Services.vue           # Serviços
│   ├── Contact.vue            # Contato
│   ├── About.vue              # Sobre a empresa
│   │
│   ├── 📁 auth/               # Páginas de autenticação
│   │   ├── Login.vue          # Login
│   │   ├── Register.vue       # Cadastro
│   │   └── Profile.vue        # Perfil do usuário
│   │
│   ├── 📁 checkout/           # Páginas de checkout
│   │   ├── Cart.vue           # Carrinho
│   │   ├── Checkout.vue       # Finalização
│   │   └── Success.vue        # Sucesso
│   │
│   └── 📁 admin/              # Páginas administrativas
│       ├── Dashboard.vue      # Dashboard
│       ├── Products.vue       # Gestão de produtos
│       └── Orders.vue         # Gestão de pedidos
│
├── 📁 utils/                   # Utilitários
│   ├── constants.js           # Constantes
│   ├── helpers.js             # Funções auxiliares
│   ├── formatters.js          # Formatadores
│   ├── validators.js          # Validadores
│   └── api-endpoints.js       # Endpoints da API
│
├── 📁 styles/                  # Estilos globais
│   ├── main.css               # CSS principal
│   ├── components.css         # Estilos de componentes
│   ├── utilities.css          # Classes utilitárias
│   └── variables.css          # Variáveis CSS
│
└── 📁 plugins/                 # Plugins Vue
    ├── toast.js               # Plugin de toast
    ├── modal.js               # Plugin de modal
    └── directives.js          # Diretivas customizadas
```

---

## 🔄 Fluxo de Dados

### 1. **Fluxo Unidirecional**

```
User Action → Component → Store → Service → API
     ↑                                        ↓
   Update ←  Store  ←  Response  ←  Service  ← API
```

### 2. **Exemplo Prático: Adicionar ao Carrinho**

```javascript
// 1. User clicks button (View)
<BaseButton @click="addToCart(product)">
  Adicionar ao Carrinho
</BaseButton>

// 2. Component method (ViewModel)
const addToCart = (product) => {
  cartStore.addItem(product) // 3. Store action
}

// 4. Store processes (Model)
const addItem = (product) => {
  // Business logic
  const existingItem = items.find(item => item.id === product.id)
  
  if (existingItem) {
    existingItem.quantity++
  } else {
    items.push({ ...product, quantity: 1 })
  }
  
  // 5. Optional API call
  cartService.updateCart(items)
  
  // 6. Notification
  showSuccess('Produto adicionado ao carrinho!')
}
```

### 3. **Reactive Updates**

```javascript
// Store state é reativo
const cartStore = useCartStore()

// Component se atualiza automaticamente
const itemCount = computed(() => cartStore.itemCount)
const totalPrice = computed(() => cartStore.totalPrice)
```

---

## 🗃️ Gerenciamento de Estado

### **Pinia Stores Architecture**

```javascript
// stores/cart.js
export const useCartStore = defineStore('cart', () => {
  // State
  const items = ref([])
  const isOpen = ref(false)
  
  // Getters (computed)
  const itemCount = computed(() => 
    items.value.reduce((total, item) => total + item.quantity, 0)
  )
  
  const totalPrice = computed(() =>
    items.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  )
  
  // Actions (methods)
  const addItem = (product, quantity = 1) => {
    const existingItem = items.value.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      items.value.push({ ...product, quantity })
    }
  }
  
  const removeItem = (productId) => {
    const index = items.value.findIndex(item => item.id === productId)
    if (index > -1) {
      items.value.splice(index, 1)
    }
  }
  
  const clearCart = () => {
    items.value = []
  }
  
  const toggleCart = () => {
    isOpen.value = !isOpen.value
  }
  
  // Persist to localStorage
  watch(items, (newItems) => {
    localStorage.setItem('cart', JSON.stringify(newItems))
  }, { deep: true })
  
  // Initialize from localStorage
  const savedItems = localStorage.getItem('cart')
  if (savedItems) {
    items.value = JSON.parse(savedItems)
  }
  
  return {
    // State
    items: readonly(items),
    isOpen,
    // Getters
    itemCount,
    totalPrice,
    // Actions
    addItem,
    removeItem,
    clearCart,
    toggleCart
  }
})
```

### **Store Communication**

```javascript
// stores/auth.js
export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token'))
  
  const logout = () => {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    
    // Clear other stores
    const cartStore = useCartStore()
    cartStore.clearCart()
  }
  
  return { user, token, logout }
})
```

---

## 🛤️ Roteamento

### **Router Configuration**

```javascript
// router/index.js
const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {
      title: 'LubriBand - Manutenção Automotiva',
      requiresAuth: false
    }
  },
  {
    path: '/produtos',
    name: 'Products',
    component: Products,
    meta: {
      title: 'Produtos - LubriBand'
    }
  },
  {
    path: '/produto/:id',
    name: 'ProductDetail',
    component: ProductDetail,
    props: true,
    meta: {
      title: 'Produto - LubriBand'
    }
  },
  {
    path: '/admin',
    component: AdminLayout,
    meta: {
      requiresAuth: true,
      requiresRole: 'admin'
    },
    children: [
      {
        path: 'dashboard',
        name: 'AdminDashboard',
        component: () => import('@/views/admin/Dashboard.vue')
      }
    ]
  }
]
```

### **Navigation Guards**

```javascript
// router/guards.js
export const authGuard = (to, from, next) => {
  const authStore = useAuthStore()
  
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    next('/login')
  } else if (to.meta.requiresRole && !authStore.hasRole(to.meta.requiresRole)) {
    next('/unauthorized')
  } else {
    next()
  }
}

// router/index.js
router.beforeEach(authGuard)
router.beforeEach((to, from, next) => {
  // Set page title
  if (to.meta.title) {
    document.title = to.meta.title
  }
  next()
})
```

---

## 🔧 Composables

### **useProducts Composable**

```javascript
// composables/useProducts.js
import { ref, computed } from 'vue'
import { productService } from '@/services'

export function useProducts() {
  const products = ref([])
  const loading = ref(false)
  const error = ref(null)
  const filters = ref({
    category: null,
    priceMin: null,
    priceMax: null,
    search: ''
  })
  
  const filteredProducts = computed(() => {
    let result = products.value
    
    if (filters.value.category) {
      result = result.filter(p => p.category === filters.value.category)
    }
    
    if (filters.value.search) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(filters.value.search.toLowerCase())
      )
    }
    
    if (filters.value.priceMin) {
      result = result.filter(p => p.price >= filters.value.priceMin)
    }
    
    if (filters.value.priceMax) {
      result = result.filter(p => p.price <= filters.value.priceMax)
    }
    
    return result
  })
  
  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    
    try {
      products.value = await productService.getProducts()
    } catch (err) {
      error.value = err.message
    } finally {
      loading.value = false
    }
  }
  
  const searchProducts = (query) => {
    filters.value.search = query
  }
  
  const filterByCategory = (category) => {
    filters.value.category = category
  }
  
  const clearFilters = () => {
    filters.value = {
      category: null,
      priceMin: null,
      priceMax: null,
      search: ''
    }
  }
  
  return {
    // State
    products: readonly(products),
    loading: readonly(loading),
    error: readonly(error),
    filters,
    // Computed
    filteredProducts,
    // Methods
    fetchProducts,
    searchProducts,
    filterByCategory,
    clearFilters
  }
}
```

### **useLoading Composable**

```javascript
// composables/useLoading.js
export function useLoading() {
  const loading = ref(false)
  
  const withLoading = async (asyncFn) => {
    loading.value = true
    try {
      return await asyncFn()
    } finally {
      loading.value = false
    }
  }
  
  return {
    loading: readonly(loading),
    withLoading
  }
}
```

### **useNotification Composable**

```javascript
// composables/useNotification.js
import { useToast } from 'vue-toastification'

export function useNotification() {
  const toast = useToast()
  
  const showSuccess = (message) => {
    toast.success(message, {
      position: 'top-right',
      timeout: 5000
    })
  }
  
  const showError = (message) => {
    toast.error(message, {
      position: 'top-right',
      timeout: 7000
    })
  }
  
  const showWarning = (message) => {
    toast.warning(message, {
      position: 'top-right',
      timeout: 6000
    })
  }
  
  return {
    showSuccess,
    showError,
    showWarning
  }
}
```

---

## 🔌 Plugin System

### **Plugin Registration**

```javascript
// main.js
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import Toast from 'vue-toastification'
import router from './router'
import App from './App.vue'

const app = createApp(App)
const pinia = createPinia()

// Register plugins
app.use(pinia)
app.use(router)
app.use(Toast, {
  transition: 'Vue-Toastification__bounce',
  maxToasts: 20,
  newestOnTop: true
})

app.mount('#app')
```

### **Custom Directives**

```javascript
// plugins/directives.js
export const lazyLoad = {
  mounted(el, binding) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          el.src = binding.value
          observer.unobserve(el)
        }
      })
    })
    observer.observe(el)
  }
}

// Usage in component
<img v-lazy-load="product.image" alt="Product" />
```

---

## 🧪 Testing Architecture

### **Component Testing**

```javascript
// tests/components/ProductCard.test.js
import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import ProductCard from '@/components/ui/ProductCard.vue'
import { useCartStore } from '@/stores/cart.js'

describe('ProductCard', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })
  
  it('displays product information correctly', () => {
    const product = {
      id: 1,
      name: 'Test Product',
      price: 99.90,
      image: '/test.jpg'
    }
    
    const wrapper = mount(ProductCard, {
      props: { product }
    })
    
    expect(wrapper.text()).toContain('Test Product')
    expect(wrapper.text()).toContain('R$ 99,90')
  })
  
  it('adds product to cart when button is clicked', async () => {
    const cartStore = useCartStore()
    const addItemSpy = vi.spyOn(cartStore, 'addItem')
    
    const wrapper = mount(ProductCard, {
      props: { product: mockProduct }
    })
    
    await wrapper.find('[data-testid="add-to-cart"]').trigger('click')
    
    expect(addItemSpy).toHaveBeenCalledWith(mockProduct)
  })
})
```

---

## 📊 Performance Considerations

### **Code Splitting**

```javascript
// Lazy loading routes
const Products = () => import('@/views/Products.vue')
const ProductDetail = () => import('@/views/ProductDetail.vue')

// Conditional imports
const AdminDashboard = () => {
  if (process.env.NODE_ENV === 'development') {
    return import('@/views/admin/Dashboard.vue')
  }
  return import('@/views/admin/Dashboard.prod.vue')
}
```

### **Memo e Optimization**

```javascript
// Computed caching
const expensiveCalculation = computed(() => {
  return heavyProcessing(products.value)
})

// Watch with immediate and deep
watch(filters, async (newFilters) => {
  await fetchProducts(newFilters)
}, { deep: true, immediate: true })
```

---

Esta documentação de arquitetura fornece uma visão detalhada de como o projeto está estruturado e como os diferentes componentes interagem entre si. Use esta documentação como referência para entender o projeto e para orientar novos desenvolvedores.
