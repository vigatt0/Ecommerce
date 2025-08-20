<template>
  <div class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden group h-full flex flex-col">
    <div class="relative overflow-hidden">
      <img 
        :src="product.image" 
        :alt="product.name"
        class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        @error="handleImageError"
      />
      
      <div class="absolute top-2 right-2 space-y-1">
        <span 
          v-if="product.isPromotion" 
          class="block bg-red-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg"
        >
          -{{ product.discountPercentage }}%
        </span>
        <span 
          v-else-if="product.isNew" 
          class="block bg-green-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg"
        >
          NOVO
        </span>
        <span 
          v-else-if="product.isFeatured" 
          class="block bg-primary-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg"
        >
          DESTAQUE
        </span>
      </div>
      
      <div class="absolute top-2 left-2">
        <span 
          v-if="!product.inStock" 
          class="bg-red-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg"
        >
          ESGOTADO
        </span>
        <span 
          v-else-if="product.price >= 299" 
          class="bg-primary-500 text-secondary-900 text-xs px-3 py-1 rounded-full font-bold shadow-lg"
        >
          FRETE GRÁTIS
        </span>
      </div>
    </div>
    
    <div class="p-4 flex-1 flex flex-col">
      <div class="mb-2">
        <span class="text-xs text-gray-500 uppercase tracking-wide">
          {{ product.category }}
        </span>
      </div>
      
      <h3 class="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 flex-shrink-0">
        {{ product.name }}
      </h3>
      
      <p class="text-gray-600 text-sm mb-3 line-clamp-2 flex-grow">
        {{ product.description }}
      </p>
      
      <div class="flex items-center justify-between mb-3 flex-shrink-0">
        <div class="flex flex-col">
          <span 
            v-if="product.isPromotion" 
            class="text-lg font-bold text-primary-600"
          >
            R$ {{ formatPrice(product.promotionalPrice ?? 0) }}
          </span>
          <span 
            :class="[
              'font-semibold',
              product.isPromotion 
                ? 'text-sm text-gray-500 line-through' 
                : 'text-lg text-primary-600'
            ]"
          >
            R$ {{ formatPrice(product.price) }}
          </span>
        </div>
        
        <div class="flex items-center">
          <StarIcon class="h-4 w-4 text-yellow-400 fill-current" />
          <span class="text-sm text-gray-600 ml-1">
            {{ product.rating || '4.5' }}
          </span>
        </div>
      </div>
      
      <div class="flex space-x-2 flex-shrink-0">
        <BaseButton
          variant="primary"
          size="sm"
          :disabled="!product.inStock"
          :loading="addingToCart"
          class="flex-1 font-semibold"
          @click="addToCart"
        >
          <ShoppingCartIcon class="h-4 w-4 mr-1" />
          {{ product.inStock ? '🛒 Adicionar' : '❌ Esgotado' }}
        </BaseButton>
        
        <BaseButton
          variant="outline"
          size="sm"
          class="px-3"
          @click="viewDetails"
        >
          👁️ Ver
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart'
import { useNotification } from '../../composables/useNotification.js'
import BaseButton from './BaseButton.vue'
import { StarIcon, ShoppingCartIcon } from '@heroicons/vue/24/outline'
import type { Product } from '../../types/Product'

const props = defineProps<{ product: Product }>()

const router = useRouter()
const cartStore = useCartStore()
const { showSuccess, showError } = useNotification()
const addingToCart = ref(false)

function formatPrice(price: number) {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price)
}

function handleImageError(event: Event) {
  (event.target as HTMLImageElement).src = '/placeholder-product.svg'
}

async function addToCart() {
  if (!props.product.inStock) return
  addingToCart.value = true
  try {
    cartStore.addItem(props.product)
    showSuccess(`${props.product.name} adicionado ao carrinho!`)
  } catch (error) {
    showError('Erro ao adicionar produto ao carrinho')
  } finally {
    addingToCart.value = false
  }
}

function viewDetails() {
  router.push(`/produto/${props.product.id}`)
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Garantir altura mínima consistente para todos os cards */
.group {
  min-height: 420px;
}

/* Alinhamento flexbox para conteúdo interno */
.flex-grow {
  flex-grow: 1;
}

.flex-shrink-0 {
  flex-shrink: 0;
}
</style>
