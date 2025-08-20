<template>
  <header class="bg-white shadow-lg sticky top-0 z-50">
    <!-- Top Bar -->
    <div class="bg-secondary-900 text-primary-400 py-2">
      <div class="container mx-auto px-4">
        <div class="flex justify-between items-center text-sm">
          <div class="flex items-center space-x-4">
            <span>📞 (11) 99999-9999</span>
            <span>✉️ contato@lubriband.com.br</span>
          </div>
          <div class="flex items-center space-x-4">
            <span>🚚 Frete Grátis acima de R$ 299</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Header -->
    <div class="container mx-auto px-4 py-4">
      <div class="flex items-center justify-between">
        <!-- Logo -->
        <router-link to="/ecommerce" class="flex items-center space-x-3">
          <img src="/logo.png" alt="LubriBand" class="h-12 w-auto" />
          <div>
            <h1 class="text-2xl font-bold text-secondary-900">LubriBand</h1>
            <p class="text-sm text-primary-600">Manutenção Automotiva</p>
          </div>
        </router-link>

        <!-- Search Bar -->
        <div class="hidden lg:flex flex-1 max-w-2xl mx-8">
          <div class="relative w-full">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar produtos, serviços..."
              class="w-full px-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              @keyup.enter="performSearch"
            />
            <button
              @click="performSearch"
              class="absolute right-0 top-0 h-full px-6 bg-primary-600 text-white rounded-r-lg hover:bg-primary-700 transition-colors"
            >
              <MagnifyingGlassIcon class="h-5 w-5" />
            </button>
          </div>
        </div>

        <!-- Right Actions -->
        <div class="flex items-center space-x-4">
          <!-- Account Menu -->
          <Menu as="div" class="relative">
            <MenuButton class="flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors">
              <UserIcon class="h-6 w-6" />
              <span class="hidden md:block text-sm">
                {{ authStore.isAuthenticated ? authStore.user?.name : 'Minha Conta' }}
              </span>
              <ChevronDownIcon class="h-4 w-4" />
            </MenuButton>
            
            <transition
              enter-active-class="transition duration-100 ease-out"
              enter-from-class="transform scale-95 opacity-0"
              enter-to-class="transform scale-100 opacity-100"
              leave-active-class="transition duration-75 ease-in"
              leave-from-class="transform scale-100 opacity-100"
              leave-to-class="transform scale-95 opacity-0"
            >
              <MenuItems class="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
                <div class="py-1">
                  <template v-if="authStore.isAuthenticated">
                    <MenuItem v-slot="{ active }">
                      <span
                        :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']"
                      >
                        Meu Perfil (Em breve)
                      </span>
                    </MenuItem>
                    <MenuItem v-slot="{ active }">
                      <span
                        :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']"
                      >
                        Meus Pedidos (Em breve)
                      </span>
                    </MenuItem>
                    <MenuItem v-slot="{ active }">
                      <button
                        @click="logout"
                        :class="[active ? 'bg-gray-100' : '', 'block w-full text-left px-4 py-2 text-sm text-gray-700']"
                      >
                        Sair
                      </button>
                    </MenuItem>
                  </template>
                  <template v-else>
                    <MenuItem v-slot="{ active }">
                      <span
                        :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']"
                      >
                        Entrar (Em breve)
                      </span>
                    </MenuItem>
                    <MenuItem v-slot="{ active }">
                      <span
                        :class="[active ? 'bg-gray-100' : '', 'block px-4 py-2 text-sm text-gray-700']"
                      >
                        Cadastrar (Em breve)
                      </span>
                    </MenuItem>
                  </template>
                </div>
              </MenuItems>
            </transition>
          </Menu>

          <!-- Cart -->
          <button
            @click="cartStore.toggleCart()"
            class="relative flex items-center space-x-2 text-gray-700 hover:text-primary-600 transition-colors"
          >
            <ShoppingCartIcon class="h-6 w-6" />
            <span class="hidden md:block text-sm">Carrinho</span>
            <span
              v-if="cartStore.itemCount > 0"
              class="absolute -top-2 -right-2 h-5 w-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center"
            >
              {{ cartStore.itemCount }}
            </span>
          </button>

          <!-- Mobile Menu Button -->
          <button
            @click="toggleMobileMenu"
            class="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
          >
            <Bars3Icon v-if="!isMobileMenuOpen" class="h-6 w-6" />
            <XMarkIcon v-else class="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="bg-gray-50 border-t border-gray-200">
      <div class="container mx-auto px-4">
        <div class="hidden lg:flex items-center space-x-8 py-3">
          <router-link
            v-for="category in categories"
            :key="category.id"
            :to="`/ecommerce/categoria/${category.slug}`"
            class="text-gray-700 hover:text-primary-600 transition-colors font-medium"
          >
            {{ category.name }}
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="transform -translate-y-full"
      enter-to-class="transform translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="transform translate-y-0"
      leave-to-class="transform -translate-y-full"
    >
      <div v-if="isMobileMenuOpen" class="lg:hidden bg-white border-t border-gray-200">
        <div class="px-4 py-4 space-y-4">
          <!-- Mobile Search -->
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar produtos..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none"
              @keyup.enter="performSearch"
            />
          </div>

          <!-- Mobile Categories -->
          <div class="space-y-2">
            <h3 class="font-semibold text-gray-900">Categorias</h3>
            <router-link
              v-for="category in categories"
              :key="category.id"
              :to="`/categoria/${category.slug}`"
              class="block py-2 text-gray-700 hover:text-primary-600 transition-colors"
              @click="closeMobileMenu"
            >
              {{ category.name }}
            </router-link>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../../stores/auth.js'
import { useCartStore } from '../../stores/cart.js'
import { categoryService } from '../../services'
import { Menu, MenuButton, MenuItems, MenuItem } from '@headlessui/vue'
import {
  MagnifyingGlassIcon,
  UserIcon,
  ShoppingCartIcon,
  Bars3Icon,
  XMarkIcon,
  ChevronDownIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const authStore = useAuthStore()
const cartStore = useCartStore()

const searchQuery = ref('')
const categories = ref([])
const isMobileMenuOpen = ref(false)

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const performSearch = () => {
  if (searchQuery.value.trim()) {
    router.push(`/ecommerce/busca?q=${encodeURIComponent(searchQuery.value)}`)
    closeMobileMenu()
  }
}

const logout = () => {
  authStore.logout()
  router.push('/')
}

const loadCategories = async () => {
  try {
    // Mock data - replace with actual API call
    categories.value = [
      { id: 1, name: 'Óleos e Lubrificantes', slug: 'oleos-lubrificantes' },
      { id: 2, name: 'Filtros', slug: 'filtros' },
      { id: 3, name: 'Freios', slug: 'freios' },
      { id: 4, name: 'Suspensão', slug: 'suspensao' },
      { id: 5, name: 'Peças do Motor', slug: 'pecas-motor' },
      { id: 6, name: 'Elétrica', slug: 'eletrica' },
      { id: 7, name: 'Acessórios', slug: 'acessorios' }
    ]
  } catch (error) {
    console.error('Erro ao carregar categorias:', error)
  }
}

onMounted(() => {
  loadCategories()
})
</script>
