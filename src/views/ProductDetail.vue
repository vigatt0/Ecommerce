<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Breadcrumb -->
    <div class="bg-white shadow-sm">
      <div class="container mx-auto px-4 py-4">
        <nav class="flex" aria-label="Breadcrumb">
          <ol class="flex items-center space-x-2">
            <li>
              <router-link to="/" class="text-gray-500 hover:text-primary-600">
                Início
              </router-link>
            </li>
            <ChevronRightIcon class="h-4 w-4 text-gray-400" />
            <li>
              <router-link to="/produtos" class="text-gray-500 hover:text-primary-600">
                Produtos
              </router-link>
            </li>
            <li v-if="product">
              <ChevronRightIcon class="h-4 w-4 text-gray-400" />
              <span class="text-gray-900 font-medium">{{ product.name }}</span>
            </li>
          </ol>
        </nav>
      </div>
    </div>

    <div v-if="isLoading" class="container mx-auto px-4 py-8">
      <div class="animate-pulse">
        <div class="grid lg:grid-cols-2 gap-12">
          <div class="bg-gray-200 h-96 rounded-lg"></div>
          <div class="space-y-4">
            <div class="h-8 bg-gray-200 rounded w-3/4"></div>
            <div class="h-4 bg-gray-200 rounded w-1/2"></div>
            <div class="h-6 bg-gray-200 rounded w-1/4"></div>
          </div>
        </div>
      </div>
    </div>

    <div v-else-if="product" class="container mx-auto px-4 py-8">
      <div class="grid lg:grid-cols-2 gap-12">
        <!-- Product Images -->
        <div class="space-y-4">
          <div class="bg-white rounded-lg p-8 shadow-sm">
            <img
              :src="selectedImage"
              :alt="product.name"
              class="w-full h-96 object-contain"
              @error="handleImageError"
            />
          </div>
          
          <div v-if="product.images && product.images.length > 1" class="grid grid-cols-4 gap-2">
            <button
              v-for="(image, index) in product.images"
              :key="index"
              @click="selectedImage = image"
              :class="[
                'bg-white rounded-lg p-2 border-2 transition-colors',
                selectedImage === image ? 'border-primary-500' : 'border-gray-200 hover:border-gray-300'
              ]"
            >
              <img :src="image" :alt="`${product.name} ${index + 1}`" class="w-full h-16 object-contain" />
            </button>
          </div>
        </div>

        <!-- Product Info -->
        <div class="space-y-6">
          <div>
            <span class="text-sm text-primary-600 font-medium uppercase tracking-wide">
              {{ product.category }}
            </span>
            <h1 class="text-3xl font-bold text-gray-900 mt-2">{{ product.name }}</h1>
            
            <div class="flex items-center mt-2">
              <div class="flex items-center">
                <StarIcon
                  v-for="n in 5"
                  :key="n"
                  :class="[
                    'h-5 w-5',
                    n <= Math.floor(product.rating || 0) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                  ]"
                />
              </div>
              <span class="ml-2 text-sm text-gray-600">
                {{ product.rating }} ({{ product.reviewCount || 0 }} avaliações)
              </span>
            </div>
          </div>

          <!-- Price -->
          <div class="border-t border-b border-gray-200 py-6">
            <div class="flex items-center space-x-4">
              <span v-if="product.isPromotion" class="text-3xl font-bold text-primary-600">
                R$ {{ formatPrice(product.promotionalPrice) }}
              </span>
              <span
                :class="[
                  'font-semibold',
                  product.isPromotion 
                    ? 'text-lg text-gray-500 line-through' 
                    : 'text-3xl text-primary-600'
                ]"
              >
                R$ {{ formatPrice(product.price) }}
              </span>
              <span v-if="product.isPromotion" class="bg-red-100 text-red-800 text-sm px-2 py-1 rounded-full">
                -{{ product.discountPercentage }}%
              </span>
            </div>
            
            <div class="mt-4 flex items-center">
              <span
                :class="[
                  'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
                  product.inStock 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                ]"
              >
                {{ product.inStock ? 'Em estoque' : 'Fora de estoque' }}
              </span>
              <span v-if="product.stockQuantity" class="ml-4 text-sm text-gray-600">
                {{ product.stockQuantity }} unidades disponíveis
              </span>
            </div>
          </div>

          <!-- Quantity and Add to Cart -->
          <div class="space-y-4">
            <div class="flex items-center space-x-4">
              <label class="text-sm font-medium text-gray-700">Quantidade:</label>
              <div class="flex items-center border border-gray-300 rounded-lg">
                <button
                  @click="decreaseQuantity"
                  :disabled="quantity <= 1"
                  class="p-2 hover:bg-gray-50 disabled:opacity-50"
                >
                  <MinusIcon class="h-4 w-4" />
                </button>
                <input
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  :max="product.stockQuantity || 99"
                  class="w-16 text-center border-0 focus:ring-0"
                />
                <button
                  @click="increaseQuantity"
                  :disabled="quantity >= (product.stockQuantity || 99)"
                  class="p-2 hover:bg-gray-50 disabled:opacity-50"
                >
                  <PlusIcon class="h-4 w-4" />
                </button>
              </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-4">
              <BaseButton
                variant="primary"
                size="lg"
                :disabled="!product.inStock"
                :loading="addingToCart"
                class="flex-1"
                @click="addToCart"
              >
                <ShoppingCartIcon class="h-5 w-5 mr-2" />
                Adicionar ao Carrinho
              </BaseButton>
              
              <BaseButton
                variant="outline"
                size="lg"
                @click="toggleWishlist"
              >
                <HeartIcon :class="['h-5 w-5', isInWishlist ? 'fill-current text-red-500' : '']" />
              </BaseButton>
            </div>
          </div>

          <!-- Product Features -->
          <div v-if="product.features" class="space-y-3">
            <h3 class="font-semibold text-gray-900">Características:</h3>
            <ul class="space-y-2">
              <li
                v-for="feature in product.features"
                :key="feature"
                class="flex items-center text-sm text-gray-600"
              >
                <CheckIcon class="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                {{ feature }}
              </li>
            </ul>
          </div>

          <!-- Shipping Info -->
          <div class="bg-gray-50 rounded-lg p-4 space-y-3">
            <h3 class="font-semibold text-gray-900">Informações de Entrega:</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div class="flex items-center">
                <TruckIcon class="h-4 w-4 text-gray-400 mr-2" />
                <span>Frete grátis acima de R$ 299</span>
              </div>
              <div class="flex items-center">
                <ClockIcon class="h-4 w-4 text-gray-400 mr-2" />
                <span>Entrega em 2-5 dias úteis</span>
              </div>
              <div class="flex items-center">
                <ShieldCheckIcon class="h-4 w-4 text-gray-400 mr-2" />
                <span>Garantia de 12 meses</span>
              </div>
              <div class="flex items-center">
                <ArrowPathIcon class="h-4 w-4 text-gray-400 mr-2" />
                <span>Devolução em 7 dias</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Product Details Tabs -->
      <div class="mt-16">
        <div class="border-b border-gray-200">
          <nav class="-mb-px flex space-x-8">
            <button
              v-for="tab in tabs"
              :key="tab.id"
              @click="activeTab = tab.id"
              :class="[
                'py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap',
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              {{ tab.name }}
            </button>
          </nav>
        </div>

        <div class="py-8">
          <!-- Description Tab -->
          <div v-if="activeTab === 'description'" class="prose max-w-none">
            <p class="text-gray-600 leading-relaxed">{{ product.description }}</p>
            <div v-if="product.detailedDescription" class="mt-6">
              <h3 class="text-lg font-semibold mb-4">Descrição Detalhada</h3>
              <div v-html="product.detailedDescription"></div>
            </div>
          </div>

          <!-- Specifications Tab -->
          <div v-else-if="activeTab === 'specifications'" class="space-y-6">
            <div v-if="product.specifications">
              <h3 class="text-lg font-semibold mb-4">Especificações Técnicas</h3>
              <dl class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  v-for="(value, key) in product.specifications"
                  :key="key"
                  class="bg-gray-50 px-4 py-3 rounded-lg"
                >
                  <dt class="text-sm font-medium text-gray-500 capitalize">{{ key }}:</dt>
                  <dd class="text-sm text-gray-900 mt-1">{{ value }}</dd>
                </div>
              </dl>
            </div>
          </div>

          <!-- Reviews Tab -->
          <div v-else-if="activeTab === 'reviews'" class="space-y-6">
            <div class="text-center py-8">
              <p class="text-gray-500">Sistema de avaliações em desenvolvimento</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Related Products -->
      <div v-if="relatedProducts.length > 0" class="mt-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-8">Produtos Relacionados</h2>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ProductCard
            v-for="relatedProduct in relatedProducts"
            :key="relatedProduct.id"
            :product="relatedProduct"
          />
        </div>
      </div>
    </div>

    <div v-else class="container mx-auto px-4 py-16 text-center">
      <h1 class="text-2xl font-bold text-gray-900 mb-4">Produto não encontrado</h1>
      <p class="text-gray-600 mb-8">O produto que você está procurando não existe ou foi removido.</p>
      <BaseButton variant="primary" @click="$router.push('/produtos')">
        Ver Todos os Produtos
      </BaseButton>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart.js'
import { useLoading } from '@/composables/useLoading.js'
import { useNotification } from '@/composables/useNotification.js'
import { productService } from '../services'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import {
  ChevronRightIcon,
  StarIcon,
  MinusIcon,
  PlusIcon,
  ShoppingCartIcon,
  HeartIcon,
  CheckIcon,
  TruckIcon,
  ClockIcon,
  ShieldCheckIcon,
  ArrowPathIcon
} from '@heroicons/vue/24/outline'

const route = useRoute()
const cartStore = useCartStore()
const { isLoading, withLoading } = useLoading()
const { showSuccess, showError } = useNotification()

// State
const product = ref(null)
const relatedProducts = ref([])
const quantity = ref(1)
const selectedImage = ref('')
const activeTab = ref('description')
const addingToCart = ref(false)
const isInWishlist = ref(false)

const tabs = [
  { id: 'description', name: 'Descrição' },
  { id: 'specifications', name: 'Especificações' },
  { id: 'reviews', name: 'Avaliações' }
]

// Methods
const formatPrice = (price) => {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price)
}

const handleImageError = (event) => {
  event.target.src = '/placeholder-product.jpg'
}

const increaseQuantity = () => {
  if (quantity.value < (product.value.stockQuantity || 99)) {
    quantity.value++
  }
}

const decreaseQuantity = () => {
  if (quantity.value > 1) {
    quantity.value--
  }
}

const addToCart = async () => {
  if (!product.value.inStock) return
  
  addingToCart.value = true
  
  try {
    for (let i = 0; i < quantity.value; i++) {
      cartStore.addItem(product.value)
    }
    showSuccess(`${quantity.value}x ${product.value.name} adicionado ao carrinho!`)
  } catch (error) {
    showError('Erro ao adicionar produto ao carrinho')
  } finally {
    addingToCart.value = false
  }
}

const toggleWishlist = () => {
  isInWishlist.value = !isInWishlist.value
  const message = isInWishlist.value 
    ? 'Produto adicionado aos favoritos' 
    : 'Produto removido dos favoritos'
  showSuccess(message)
}

const loadProduct = async (productId) => {
  await withLoading(async () => {
    try {
      // Mock data - replace with actual API call
      product.value = {
        id: parseInt(productId),
        name: 'Óleo Diesel Maxlub 15W40',
        description: 'Óleo lubrificante premium para motores a diesel, formulado com tecnologia avançada para proporcionar máxima proteção e performance.',
        detailedDescription: `
          <p>O Óleo Diesel Maxlub 15W40 é desenvolvido especialmente para motores a diesel de alta performance, oferecendo proteção superior contra desgaste, corrosão e formação de depósitos.</p>
          
          <h4>Benefícios:</h4>
          <ul>
            <li>Proteção superior contra desgaste do motor</li>
            <li>Excelente dispersão de fuligem</li>
            <li>Controle de oxidação e corrosão</li>
            <li>Manutenção da viscosidade em altas temperaturas</li>
            <li>Intervalos estendidos de troca</li>
          </ul>
          
          <h4>Aplicações:</h4>
          <p>Recomendado para caminhões, ônibus, tratores, máquinas de construção e equipamentos industriais com motores a diesel.</p>
        `,
        category: 'Óleos e Lubrificantes',
        price: 199.90,
        promotionalPrice: 159.90,
        isPromotion: true,
        discountPercentage: 20,
        image: '/oleo1.jpg',
        images: ['/oleo1.jpg', '/oleo2.jpg', '/oleo3.jpg'],
        rating: 4.8,
        reviewCount: 127,
        inStock: true,
        stockQuantity: 45,
        features: [
          'Viscosidade SAE 15W40',
          'Tecnologia anti-espuma',
          'Resistente a altas temperaturas',
          'Aprovado por fabricantes renomados',
          'Embalagem de 20 litros'
        ],
        specifications: {
          'Viscosidade': 'SAE 15W40',
          'Volume': '20 Litros',
          'Densidade': '0.875 g/cm³',
          'Ponto de Fulgor': '220°C',
          'Índice de Viscosidade': '140',
          'Categoria API': 'CI-4/SL',
          'Categoria ACEA': 'E7/E4'
        }
      }
      
      selectedImage.value = product.value.image
      
      // Load related products
      relatedProducts.value = [
        {
          id: 2,
          name: 'Filtro de Ar Tecfil',
          category: 'Filtros',
          price: 89.90,
          image: '/filtro1.jpg',
          rating: 4.6,
          inStock: true
        },
        {
          id: 3,
          name: 'Óleo Motor 5W30',
          category: 'Óleos e Lubrificantes',
          price: 149.90,
          image: '/oleo1.jpg',
          rating: 4.7,
          inStock: true
        }
      ]
    } catch (error) {
      console.error('Erro ao carregar produto:', error)
      product.value = null
    }
  })
}

onMounted(() => {
  const productId = route.params.id
  if (productId) {
    loadProduct(productId)
  }
})
</script>