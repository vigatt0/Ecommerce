<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-secondary-900 to-secondary-800 text-white overflow-hidden">
      <div class="absolute inset-0 bg-black bg-opacity-30"></div>
      <div class="relative container mx-auto px-4 py-20 lg:py-32">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div class="space-y-8">
            <div class="space-y-4">
              <h1 class="text-4xl lg:text-6xl font-bold leading-tight">
                Especialistas em 
                <span class="text-primary-400">Manutenção Automotiva</span>
              </h1>
              <p class="text-xl text-gray-300 leading-relaxed">
                Há mais de 20 anos oferecendo produtos de qualidade e serviços especializados 
                para manter seu veículo sempre em perfeito estado.
              </p>
            </div>
            
            <div class="flex flex-col sm:flex-row gap-4">
              <BaseButton variant="primary" size="lg" @click="scrollToProducts">
                🛒 Ver Produtos
              </BaseButton>
              <BaseButton variant="outline" size="lg" @click="$router.push('/ecommerce/servicos')">
                🔧 Nossos Serviços
              </BaseButton>
            </div>
            
            <div class="grid grid-cols-3 gap-6 pt-8">
              <div class="text-center">
                <div class="text-3xl font-bold text-primary-400">20+</div>
                <div class="text-sm text-gray-300">Anos de Experiência</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-primary-400">5000+</div>
                <div class="text-sm text-gray-300">Clientes Satisfeitos</div>
              </div>
              <div class="text-center">
                <div class="text-3xl font-bold text-primary-400">98%</div>
                <div class="text-sm text-gray-300">Aprovação</div>
              </div>
            </div>
          </div>
          
          <div class="relative">
            <div class="w-full h-96 bg-gradient-to-r from-primary-600 to-secondary-700 rounded-lg shadow-2xl flex items-center justify-center">
              <div class="text-center text-white">
                <WrenchScrewdriverIcon class="h-24 w-24 mx-auto mb-4 opacity-20" />
                <h3 class="text-2xl font-bold">Manutenção Automotiva</h3>
                <p class="text-lg">Profissional e Especializada</p>
              </div>
            </div>
            <div class="absolute -bottom-6 -left-6 bg-gradient-to-r from-primary-500 to-primary-600 text-secondary-900 p-6 rounded-lg shadow-xl border-2 border-white">
              <div class="flex items-center space-x-4">
                <TruckIcon class="h-8 w-8 text-secondary-900 drop-shadow-lg" />
                <div>
                  <div class="font-bold text-secondary-900 text-lg drop-shadow-md">Frete Grátis</div>
                  <div class="text-sm text-secondary-800 font-medium drop-shadow-sm">Acima de R$ 299</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8">
          <div class="text-center space-y-4">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
              <ShieldCheckIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold">Produtos Certificados</h3>
            <p class="text-gray-600">Trabalhamos apenas com marcas reconhecidas e produtos certificados para garantir a qualidade.</p>
          </div>
          
          <div class="text-center space-y-4">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
              <UserGroupIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold">Equipe Especializada</h3>
            <p class="text-gray-600">Nossos profissionais são especializados e capacitados para oferecer o melhor atendimento.</p>
          </div>
          
          <div class="text-center space-y-4">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto">
              <ClockIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold">Entrega Rápida</h3>
            <p class="text-gray-600">Entregamos seus produtos com agilidade e segurança para toda a região metropolitana.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products Section -->
    <section ref="productsSection" class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Produtos em Destaque
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Selecionamos os melhores produtos para manter seu veículo sempre em perfeito funcionamento
          </p>
        </div>
        
        <div v-if="isLoading" class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="n in 4" :key="n" class="animate-pulse">
            <div class="bg-gray-200 h-48 rounded-lg mb-4"></div>
            <div class="h-4 bg-gray-200 rounded mb-2"></div>
            <div class="h-4 bg-gray-200 rounded w-2/3"></div>
          </div>
        </div>
        
        <div v-else class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          <ProductCard
            v-for="product in featuredProducts"
            :key="product.id"
            :product="product"
          />
        </div>
        
        <div class="text-center mt-12">
          <BaseButton variant="primary" size="lg" @click="$router.push('/ecommerce/produtos')">
            Ver Todos os Produtos
          </BaseButton>
        </div>
      </div>
    </section>

    <!-- Categories Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Categorias de Produtos
          </h2>
          <p class="text-lg text-gray-600">
            Encontre exatamente o que precisa para seu veículo
          </p>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          <div
            v-for="category in categories"
            :key="category.id"
            @click="$router.push(`/ecommerce/categoria/${category.slug}`)"
            class="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-all duration-300 cursor-pointer group border-2 border-transparent hover:border-primary-200"
          >
            <div class="w-16 h-16 mx-auto mb-4 bg-primary-100 rounded-full flex items-center justify-center group-hover:bg-primary-200 transition-colors">
              <component :is="category.icon" class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="font-semibold text-gray-900">{{ category.name }}</h3>
            <p class="text-sm text-gray-600 mt-1">{{ category.count }} produtos</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Services Section -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div class="w-full h-80 bg-gradient-to-br from-secondary-800 to-secondary-900 rounded-lg shadow-lg flex items-center justify-center relative overflow-hidden">
              <div class="text-center text-white z-10">
                <CogIcon class="h-16 w-16 mx-auto mb-4 opacity-20" />
                <WrenchScrewdriverIcon class="h-12 w-12 mx-auto mb-4 opacity-30" />
                <h3 class="text-xl font-bold">Serviços Automotivos</h3>
                <p class="text-sm opacity-80">Profissionais Qualificados</p>
              </div>
              <div class="absolute top-4 right-4 opacity-10">
                <BoltIcon class="h-24 w-24" />
              </div>
              <div class="absolute bottom-4 left-4 opacity-10">
                <ShieldCheckIcon class="h-20 w-20" />
              </div>
            </div>
          </div>
          
          <div class="space-y-6">
            <div>
              <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Serviços Especializados
              </h2>
              <p class="text-lg text-gray-600">
                Além dos produtos, oferecemos uma gama completa de serviços 
                automotivos realizados por profissionais qualificados.
              </p>
            </div>
            
            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <CheckCircleIcon class="h-6 w-6 text-green-500 mt-0.5" />
                <div>
                  <h4 class="font-semibold">Troca de Óleo e Filtros</h4>
                  <p class="text-gray-600">Manutenção preventiva completa do seu motor</p>
                </div>
              </div>
              
              <div class="flex items-start space-x-3">
                <CheckCircleIcon class="h-6 w-6 text-green-500 mt-0.5" />
                <div>
                  <h4 class="font-semibold">Revisão de Freios</h4>
                  <p class="text-gray-600">Inspeção e manutenção do sistema de frenagem</p>
                </div>
              </div>
              
              <div class="flex items-start space-x-3">
                <CheckCircleIcon class="h-6 w-6 text-green-500 mt-0.5" />
                <div>
                  <h4 class="font-semibold">Suspensão e Direção</h4>
                  <p class="text-gray-600">Ajustes e reparos para maior conforto e segurança</p>
                </div>
              </div>
            </div>
            
            <BaseButton variant="primary" size="lg" @click="$router.push('/ecommerce/servicos')">
              Conhecer Todos os Serviços
            </BaseButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            O que Nossos Clientes Dizem
          </h2>
        </div>
        
        <div class="grid md:grid-cols-3 gap-8">
          <div
            v-for="testimonial in testimonials"
            :key="testimonial.id"
            class="bg-white p-6 rounded-lg shadow-md"
          >
            <div class="flex justify-center mb-4">
              <div class="flex text-yellow-400">
                <StarIcon v-for="n in 5" :key="n" class="h-5 w-5 fill-current" />
              </div>
            </div>
            <p class="text-gray-600 mb-6">{{ testimonial.comment }}</p>
            <div class="flex flex-col items-center">
              <img 
                :src="testimonial.avatar || '/default-avatar.svg'" 
                :alt="testimonial.name"
                class="w-16 h-16 rounded-full object-cover border-2 border-primary-400 shadow-md mb-2"
                @error="$event.target.src = '/default-avatar.svg'"
              />
              <div class="text-center">
                <h4 class="font-semibold">{{ testimonial.name }}</h4>
                <p class="text-sm text-gray-500">{{ testimonial.role }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="py-16 bg-primary-600 text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-4">
          Receba Nossas Ofertas e Novidades
        </h2>
        <p class="text-xl mb-8 text-primary-100">
          Seja o primeiro a saber sobre promoções e lançamentos
        </p>
        
        <form @submit.prevent="subscribeNewsletter" class="max-w-md mx-auto">
          <div class="flex">
            <input
              v-model="email"
              type="email"
              placeholder="Seu melhor e-mail"
              required
              class="flex-grow px-4 py-3 rounded-l-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-400"
            >
            <button
              type="submit"
              class="bg-secondary-800 px-6 py-3 rounded-r-lg font-medium hover:bg-secondary-700 transition-colors focus:outline-none focus:ring-2 focus:ring-secondary-600"
              :class="{ 'opacity-75 cursor-not-allowed': subscribing }"
              :disabled="subscribing"
            >
              {{ subscribing ? 'Inscrevendo...' : 'Inscrever' }}
            </button>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProductCard from '@/components/ui/ProductCard.vue'
import { useLoading } from '@/composables/useLoading'
import { useNotification } from '@/composables/useNotification'
import { 
  WrenchScrewdriverIcon, 
  ShieldCheckIcon,
  UserGroupIcon,
  ClockIcon,
  TruckIcon,
  StarIcon,
  CogIcon,
  BoltIcon,
  CheckCircleIcon,
  SparklesIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const { isLoading } = useLoading()
const { showSuccess, showError } = useNotification()

const featuredProducts = ref([])
const email = ref('')
const subscribing = ref(false)
const productsSection = ref(null)

// Mock data - replace with actual API calls
const categories = ref([
  { id: 1, name: 'Óleos e Lubrificantes', slug: 'oleos-lubrificantes', count: 45, icon: SparklesIcon },
  { id: 2, name: 'Filtros', slug: 'filtros', count: 32, icon: CogIcon },
  { id: 3, name: 'Freios', slug: 'freios', count: 28, icon: BoltIcon },
  { id: 4, name: 'Suspensão', slug: 'suspensao', count: 19, icon: WrenchScrewdriverIcon },
  { id: 5, name: 'Peças do Motor', slug: 'pecas-motor', count: 56, icon: CogIcon },
  { id: 6, name: 'Elétrica', slug: 'eletrica', count: 23, icon: BoltIcon },
  { id: 7, name: 'Acessórios', slug: 'acessorios', count: 41, icon: WrenchScrewdriverIcon },
  { id: 8, name: 'Pneus', slug: 'pneus', count: 15, icon: CogIcon }
])

const testimonials = ref([
  {
    id: 1,
    name: 'Carlos Silva',
    role: 'Proprietário de Frota',
    comment: 'Excelente atendimento e produtos de qualidade. Já sou cliente há mais de 10 anos e sempre fui muito bem atendido.',
    avatar: '/avatar1.svg'
  },
  {
    id: 2,
    name: 'Maria Santos',
    role: 'Motorista Particular',
    comment: 'Preços justos e entrega rápida. A equipe é muito prestativa e sempre me ajuda a escolher os melhores produtos.',
    avatar: '/avatar2.svg'
  },
  {
    id: 3,
    name: 'João Oliveira',
    role: 'Mecânico',
    comment: 'Trabalho com a LubriBand há anos. Produtos confiáveis e suporte técnico excepcional para minha oficina.',
    avatar: '/avatar3.svg'
  }
])

const loadFeaturedProducts = () => {
  isLoading.value = true;
  
  // Use dynamic import for products data
  import('@/data/products.json')
    .then(module => {
      console.log("Loaded products successfully");
      featuredProducts.value = module.default.slice(0, 4);
    })
    .catch(error => {
      console.error("Error loading products:", error);
      // Fallback to mock data if needed
      featuredProducts.value = [
        {
          id: 1,
          name: 'Óleo Diesel Shell Rimula R6 LM 10W-30',
          description: 'Óleo lubrificante sintético de alta performance para motores a diesel',
          category: 'Óleos e Lubrificantes',
          price: 299.90,
          promotionalPrice: 239.90,
          isPromotion: true,
          discountPercentage: 20,
          image: '/oleo1.jpg',
          rating: 4.9,
          inStock: true,
          isFeatured: true
        },
        {
          id: 2,
          name: 'Filtro de Ar Mann-Filter C 25 860',
          description: 'Filtro de ar de alta eficiência para caminhões e ônibus',
          category: 'Filtros',
          price: 149.90,
          image: '/filtro1.jpg',
          rating: 4.8,
          inStock: true,
          isNew: true
        },
        {
          id: 3,
          name: 'Pastilha de Freio Fras-le PD/1354',
          description: 'Pastilha de freio cerâmica premium com baixo ruído',
          category: 'Freios',
          price: 189.90,
          promotionalPrice: 159.90,
          isPromotion: true,
          discountPercentage: 16,
          image: '/pastilhafreio.webp',
          rating: 4.9,
          inStock: true,
          isFeatured: true
        },
        {
          id: 4,
          name: 'Amortecedor Dianteiro Monroe G8045',
          description: 'Amortecedor dianteiro hidráulico Monroe Gas-Magnum',
          category: 'Suspensão',
          price: 349.90,
          image: '/dianteiroamortecedor.webp',
          rating: 4.7,
          inStock: true
        }
      ];
    })
    .finally(() => {
      isLoading.value = false;
    });
}

const scrollToProducts = () => {
  productsSection.value?.scrollIntoView({ behavior: 'smooth' })
}

const subscribeNewsletter = async () => {
  subscribing.value = true
  
  try {
    // Mock API call - replace with actual implementation
    await new Promise(resolve => setTimeout(resolve, 1000))
    showSuccess('Inscrição realizada com sucesso! Obrigado.')
    email.value = ''
  } catch (error) {
    showError('Erro ao realizar inscrição. Tente novamente.')
  } finally {
    subscribing.value = false
  }
}

onMounted(() => {
  if (!featuredProducts.value.length) {
    loadFeaturedProducts()
  }
})
</script>
