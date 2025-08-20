<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-automotive-oil to-gray-800 text-white py-16">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-4xl lg:text-5xl font-bold mb-6">
          Serviços Especializados
        </h1>
        <p class="text-xl text-gray-300 max-w-3xl mx-auto">
          Oferecemos uma gama completa de serviços automotivos realizados por profissionais 
          qualificados com equipamentos de última geração
        </p>
      </div>
    </section>

    <!-- Services Grid -->
    <section class="py-16">
      <div class="container mx-auto px-4">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="service in services"
            :key="service.id"
            class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
              <component :is="service.icon" class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">{{ service.name }}</h3>
            <p class="text-gray-600 mb-4">{{ service.description }}</p>
            <div class="space-y-2 mb-6">
              <div v-for="feature in service.features" :key="feature" class="flex items-center text-sm">
                <CheckIcon class="h-4 w-4 text-green-500 mr-2" />
                <span>{{ feature }}</span>
              </div>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-2xl font-bold text-primary-600">{{ service.price }}</span>
              <BaseButton variant="outline" size="sm" @click="contactService(service)">
                Solicitar
              </BaseButton>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="py-16 bg-white">
      <div class="container mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 mb-4">
            Por que Escolher Nossos Serviços?
          </h2>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Mais de 20 anos de experiência e milhares de clientes satisfeitos
          </p>
        </div>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <UserGroupIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-lg font-semibold mb-2">Equipe Especializada</h3>
            <p class="text-gray-600">Técnicos certificados e experientes</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <WrenchScrewdriverIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-lg font-semibold mb-2">Equipamentos Modernos</h3>
            <p class="text-gray-600">Tecnologia de ponta para diagnósticos precisos</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShieldCheckIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-lg font-semibold mb-2">Garantia Total</h3>
            <p class="text-gray-600">Garantia de 6 meses em todos os serviços</p>
          </div>
          
          <div class="text-center">
            <div class="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ClockIcon class="h-8 w-8 text-primary-600" />
            </div>
            <h3 class="text-lg font-semibold mb-2">Agilidade</h3>
            <p class="text-gray-600">Serviços executados no prazo acordado</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact CTA -->
    <section class="py-16 bg-primary-600 text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-4">
          Precisa de um Orçamento?
        </h2>
        <p class="text-xl mb-8 text-primary-100">
          Entre em contato conosco e solicite um orçamento personalizado
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <BaseButton variant="secondary" size="lg" @click="$router.push('/contato')">
            Solicitar Orçamento
          </BaseButton>
          <BaseButton variant="outline" size="lg" @click="callPhone">
            📞 (11) 99999-9999
          </BaseButton>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useNotification } from '@/composables/useNotification.js'
import BaseButton from '@/components/ui/BaseButton.vue'
import {
  CheckIcon,
  UserGroupIcon,
  WrenchScrewdriverIcon,
  ShieldCheckIcon,
  ClockIcon,
  CogIcon,
  SparklesIcon,
  TruckIcon,
  BoltIcon
} from '@heroicons/vue/24/outline'

const { showSuccess } = useNotification()

const services = ref([
  {
    id: 1,
    name: 'Troca de Óleo e Filtros',
    description: 'Manutenção preventiva completa do sistema de lubrificação do seu veículo',
    price: 'A partir de R$ 89,90',
    icon: SparklesIcon,
    features: [
      'Óleo sintético ou semissintético',
      'Filtro de óleo original',
      'Verificação de níveis',
      'Inspeção visual do motor'
    ]
  },
  {
    id: 2,
    name: 'Revisão de Freios',
    description: 'Inspeção e manutenção completa do sistema de frenagem',
    price: 'A partir de R$ 149,90',
    icon: BoltIcon,
    features: [
      'Verificação de pastilhas e discos',
      'Teste do fluido de freio',
      'Ajuste do freio de mão',
      'Inspeção das mangueiras'
    ]
  },
  {
    id: 3,
    name: 'Suspensão e Direção',
    description: 'Serviços especializados em suspensão e sistema de direção',
    price: 'A partir de R$ 199,90',
    icon: WrenchScrewdriverIcon,
    features: [
      'Alinhamento e balanceamento',
      'Troca de amortecedores',
      'Verificação de pivôs e buchas',
      'Teste de direção hidráulica'
    ]
  },
  {
    id: 4,
    name: 'Diagnóstico Eletrônico',
    description: 'Diagnóstico completo dos sistemas eletrônicos do veículo',
    price: 'A partir de R$ 79,90',
    icon: CogIcon,
    features: [
      'Scanner automotivo',
      'Teste de sensores',
      'Verificação de códigos de erro',
      'Relatório detalhado'
    ]
  },
  {
    id: 5,
    name: 'Ar Condicionado',
    description: 'Manutenção e reparo do sistema de ar condicionado',
    price: 'A partir de R$ 129,90',
    icon: SparklesIcon,
    features: [
      'Limpeza do sistema',
      'Troca do filtro de cabine',
      'Recarga de gás refrigerante',
      'Teste de funcionamento'
    ]
  },
  {
    id: 6,
    name: 'Serviços para Frotas',
    description: 'Soluções especializadas para frotas de veículos comerciais',
    price: 'Consulte condições',
    icon: TruckIcon,
    features: [
      'Atendimento in loco',
      'Contratos personalizados',
      'Manutenção preventiva',
      'Relatórios de gestão'
    ]
  }
])

const contactService = (service) => {
  showSuccess(`Redirecionando para solicitar o serviço: ${service.name}`)
  // Implement service request logic
}

const callPhone = () => {
  window.open('tel:+5511999999999', '_self')
}
</script>
