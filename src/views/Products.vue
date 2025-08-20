<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Page Header -->
    <div class="bg-white shadow-sm">
      <div class="container mx-auto px-4 py-8">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900">
              {{ currentCategory ? currentCategory.name : 'Todos os Produtos' }}
            </h1>
            <p class="text-gray-600 mt-2">
              {{ filteredProducts.length }} produtos encontrados
            </p>
          </div>
          
          <!-- Search and Filters -->
          <div class="mt-6 lg:mt-0 flex flex-col sm:flex-row gap-4">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Buscar produtos..."
                class="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              />
              <MagnifyingGlassIcon class="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
            
            <select
              v-model="sortBy"
              class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="name">Nome A-Z</option>
              <option value="price-asc">Menor Preço</option>
              <option value="price-desc">Maior Preço</option>
              <option value="rating">Melhor Avaliação</option>
            </select>
          </div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Sidebar Filters -->
        <aside class="lg:w-64 space-y-6">
          <!-- Categories Filter -->
          <div class="bg-white p-6 rounded-lg shadow-sm">
            <h3 class="text-lg font-semibold mb-4">Categorias</h3>
            <div class="space-y-2">
              <label class="flex items-center">
                <input
                  type="radio"
                  v-model="selectedCategory"
                  value=""
                  class="h-4 w-4 text-primary-600 focus:ring-primary-500"
                />
                <span class="ml-2">Todas as Categorias</span>
              </label>
              <label
                v-for="category in categories"
                :key="category.id"
                class="flex items-center"
              >
                <input
                  type="radio"
                  v-model="selectedCategory"
                  :value="category.slug"
                  class="h-4 w-4 text-primary-600 focus:ring-primary-500"
                />
                <span class="ml-2">{{ category.name }}</span>
              </label>
            </div>
          </div>

          <!-- Price Filter -->
          <div class="bg-white p-6 rounded-lg shadow-sm">
            <h3 class="text-lg font-semibold mb-4">Faixa de Preço</h3>
            <div class="space-y-4">
              <div class="grid grid-cols-2 gap-2">
                <input
                  v-model.number="priceRange.min"
                  type="number"
                  placeholder="Min"
                  class="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
                <input
                  v-model.number="priceRange.max"
                  type="number"
                  placeholder="Max"
                  class="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                />
              </div>
              <div class="space-y-2">
                <label class="flex items-center">
                  <input
                    type="checkbox"
                    v-model="filters.inStock"
                    class="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                  />
                  <span class="ml-2">Apenas em estoque</span>
                </label>
                <label class="flex items-center">
                  <input
                    type="checkbox"
                    v-model="filters.onSale"
                    class="h-4 w-4 text-primary-600 focus:ring-primary-500 rounded"
                  />
                  <span class="ml-2">Em promoção</span>
                </label>
              </div>
            </div>
          </div>
        </aside>

        <!-- Products Grid -->
        <main class="flex-1">
          <div v-if="isLoading" class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="n in 9" :key="n" class="animate-pulse">
              <div class="bg-gray-200 h-64 rounded-lg mb-4"></div>
              <div class="h-4 bg-gray-200 rounded mb-2"></div>
              <div class="h-4 bg-gray-200 rounded w-2/3"></div>
            </div>
          </div>
          
          <div v-else-if="filteredProducts.length === 0" class="text-center py-16">
            <div class="text-gray-400 mb-4">
              <svg class="mx-auto h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path>
              </svg>
            </div>
            <h3 class="text-lg font-medium text-gray-900 mb-2">Nenhum produto encontrado</h3>
            <p class="text-gray-600">Tente ajustar os filtros ou buscar por outros termos</p>
          </div>
          
          <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            <ProductCard
              v-for="product in paginatedProducts"
              :key="product.id"
              :product="product"
            />
          </div>

          <!-- Pagination -->
          <div v-if="totalPages > 1" class="mt-12 flex justify-center">
            <nav class="flex space-x-2">
              <button
                @click="currentPage--"
                :disabled="currentPage === 1"
                class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Anterior
              </button>
              
              <button
                v-for="page in visiblePages"
                :key="page"
                @click="currentPage = page"
                :class="[
                  'px-3 py-2 text-sm font-medium rounded-md',
                  page === currentPage 
                    ? 'text-white bg-primary-600 border border-primary-600' 
                    : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
                ]"
              >
                {{ page }}
              </button>
              
              <button
                @click="currentPage++"
                :disabled="currentPage === totalPages"
                class="px-3 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Próximo
              </button>
            </nav>
          </div>
        </main>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useLoading } from '@/composables/useLoading.js'
import { productService } from '../services'
import ProductCard from '@/components/ui/ProductCard.vue'
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'

const route = useRoute()
const { isLoading, withLoading } = useLoading()

// State
const products = ref([])
const searchQuery = ref('')
const selectedCategory = ref('')
const sortBy = ref('name')
const currentPage = ref(1)
const itemsPerPage = 12

const priceRange = ref({ min: null, max: null })
const filters = ref({
  inStock: false,
  onSale: false
})

// Mock categories
const categories = ref([
  { id: 1, name: 'Óleos e Lubrificantes', slug: 'oleos-lubrificantes' },
  { id: 2, name: 'Filtros', slug: 'filtros' },
  { id: 3, name: 'Freios', slug: 'freios' },
  { id: 4, name: 'Suspensão', slug: 'suspensao' },
  { id: 5, name: 'Peças do Motor', slug: 'pecas-motor' },
  { id: 6, name: 'Elétrica', slug: 'eletrica' },
  { id: 7, name: 'Acessórios', slug: 'acessorios' }
])

// Computed
const currentCategory = computed(() => {
  if (!selectedCategory.value) return null
  return categories.value.find(cat => cat.slug === selectedCategory.value)
})

const filteredProducts = computed(() => {
  let filtered = products.value

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(product =>
      product.name.toLowerCase().includes(query) ||
      product.description.toLowerCase().includes(query)
    )
  }

  // Filter by category
  if (selectedCategory.value) {
    filtered = filtered.filter(product => 
      product.categorySlug === selectedCategory.value
    )
  }

  // Filter by price range
  if (priceRange.value.min !== null) {
    filtered = filtered.filter(product => product.price >= priceRange.value.min)
  }
  if (priceRange.value.max !== null) {
    filtered = filtered.filter(product => product.price <= priceRange.value.max)
  }

  // Filter by stock
  if (filters.value.inStock) {
    filtered = filtered.filter(product => product.inStock)
  }

  // Filter by promotion
  if (filters.value.onSale) {
    filtered = filtered.filter(product => product.isPromotion)
  }

  // Sort products
  switch (sortBy.value) {
    case 'price-asc':
      filtered.sort((a, b) => a.price - b.price)
      break
    case 'price-desc':
      filtered.sort((a, b) => b.price - a.price)
      break
    case 'rating':
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0))
      break
    default:
      filtered.sort((a, b) => a.name.localeCompare(b.name))
  }

  return filtered
})

const totalPages = computed(() => Math.ceil(filteredProducts.value.length / itemsPerPage))

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  const end = start + itemsPerPage
  return filteredProducts.value.slice(start, end)
})

const visiblePages = computed(() => {
  const delta = 2
  const range = []
  const rangeWithDots = []

  for (let i = Math.max(2, currentPage.value - delta); 
       i <= Math.min(totalPages.value - 1, currentPage.value + delta); 
       i++) {
    range.push(i)
  }

  if (currentPage.value - delta > 2) {
    rangeWithDots.push(1, '...')
  } else {
    rangeWithDots.push(1)
  }

  rangeWithDots.push(...range)

  if (currentPage.value + delta < totalPages.value - 1) {
    rangeWithDots.push('...', totalPages.value)
  } else {
    rangeWithDots.push(totalPages.value)
  }

  return rangeWithDots.filter((item, index, array) => array.indexOf(item) === index)
})

// Methods
const loadProducts = async () => {
  await withLoading(async () => {
    try {
      // Try to load from JSON file
      const response = await fetch('/src/data/products.json')
      const productsData = await response.json()
      
      // Add categorySlug to each product
      products.value = productsData.map(product => ({
        ...product,
        categorySlug: getCategorySlug(product.category)
      }))
      
      // Generate additional products for demo
      const additionalProducts = Array.from({ length: 16 }, (_, i) => ({
        id: productsData.length + i + 1,
        name: `Produto Adicional ${i + 1}`,
        description: `Descrição detalhada do produto adicional ${i + 1} com características específicas`,
        category: categories.value[i % categories.value.length].name,
        categorySlug: categories.value[i % categories.value.length].slug,
        price: Math.floor(Math.random() * 400) + 99,
        promotionalPrice: Math.floor(Math.random() * 300) + 79,
        isPromotion: Math.random() > 0.6,
        discountPercentage: Math.floor(Math.random() * 30) + 10,
        image: i % 4 === 0 ? '/oleo1.jpg' : i % 4 === 1 ? '/filtro1.jpg' : i % 4 === 2 ? '/brake-pad.jpg' : '/shock-absorber.jpg',
        rating: Math.round((Math.random() * 1.5 + 3.5) * 10) / 10,
        inStock: Math.random() > 0.15,
        isNew: Math.random() > 0.8,
        isFeatured: Math.random() > 0.9
      }))
      
      products.value = [...products.value, ...additionalProducts]
      
    } catch (error) {
      console.error('Error loading products:', error)
      // Fallback to basic mock data
      products.value = [
        {
          id: 1,
          name: 'Óleo Diesel Shell Rimula R6 LM 10W-30',
          description: 'Óleo lubrificante sintético de alta performance',
          category: 'Óleos e Lubrificantes',
          categorySlug: 'oleos-lubrificantes',
          price: 299.90,
          promotionalPrice: 239.90,
          isPromotion: true,
          discountPercentage: 20,
          image: '/oleo1.jpg',
          rating: 4.9,
          inStock: true,
          isFeatured: true
        }
      ]
    }
  })
}

const getCategorySlug = (categoryName) => {
  const slugMap = {
    'Óleos e Lubrificantes': 'oleos-lubrificantes',
    'Filtros': 'filtros',
    'Freios': 'freios',
    'Suspensão': 'suspensao',
    'Peças do Motor': 'pecas-motor',
    'Elétrica': 'eletrica',
    'Acessórios': 'acessorios'
  }
  return slugMap[categoryName] || categoryName.toLowerCase().replace(/\s+/g, '-')
}

// Watchers
watch([searchQuery, selectedCategory, sortBy, priceRange, filters], () => {
  currentPage.value = 1
}, { deep: true })

// Lifecycle
onMounted(() => {
  // Set category from route params
  if (route.params.category) {
    selectedCategory.value = route.params.category
  }
  
  // Set search query from route query
  if (route.query.q) {
    searchQuery.value = route.query.q
  }
  
  loadProducts()
})
</script>
