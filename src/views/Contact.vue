<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <section class="bg-gradient-to-br from-automotive-oil to-gray-800 text-white py-16">
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-4xl lg:text-5xl font-bold mb-6">
          Entre em Contato
        </h1>
        <p class="text-xl text-gray-300 max-w-2xl mx-auto">
          Estamos aqui para ajudar! Entre em contato conosco através dos canais abaixo 
          ou envie uma mensagem através do formulário
        </p>
      </div>
    </section>

    <div class="container mx-auto px-4 py-16">
      <div class="grid lg:grid-cols-3 gap-12">
        <!-- Contact Information -->
        <div class="lg:col-span-1 space-y-8">
          <div>
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Informações de Contato</h2>
            
            <div class="space-y-6">
              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <PhoneIcon class="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Telefone</h3>
                  <p class="text-gray-600">(11) 99999-9999</p>
                  <p class="text-gray-600">(11) 3333-4444</p>
                  <p class="text-sm text-gray-500 mt-1">Seg - Sex: 8h às 18h | Sáb: 8h às 12h</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <EnvelopeIcon class="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">E-mail</h3>
                  <p class="text-gray-600">contato@lubriband.com.br</p>
                  <p class="text-gray-600">vendas@lubriband.com.br</p>
                  <p class="text-sm text-gray-500 mt-1">Respondemos em até 24h</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPinIcon class="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">Endereço</h3>
                  <p class="text-gray-600">Rua das Oficinas, 123</p>
                  <p class="text-gray-600">Vila Industrial - São Paulo/SP</p>
                  <p class="text-gray-600">CEP: 01234-567</p>
                </div>
              </div>

              <div class="flex items-start space-x-4">
                <div class="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <ChatBubbleLeftIcon class="h-6 w-6 text-primary-600" />
                </div>
                <div>
                  <h3 class="font-semibold text-gray-900">WhatsApp</h3>
                  <p class="text-gray-600">(11) 99999-9999</p>
                  <BaseButton
                    variant="outline"
                    size="sm"
                    class="mt-2"
                    @click="openWhatsApp"
                  >
                    Conversar no WhatsApp
                  </BaseButton>
                </div>
              </div>
            </div>
          </div>

          <!-- Social Media -->
          <div>
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Redes Sociais</h3>
            <div class="flex space-x-4">
              <a href="#" class="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <span class="sr-only">Facebook</span>
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" class="w-10 h-10 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors">
                <span class="sr-only">Twitter</span>
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a href="#" class="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors">
                <span class="sr-only">Instagram</span>
                <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.1.12.112.225.085.347-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.747 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.624 0 11.99-5.367 11.99-11.99C24.007 5.367 18.641.001 12.017.001z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div class="lg:col-span-2">
          <div class="bg-white rounded-lg shadow-md p-8">
            <h2 class="text-2xl font-bold text-gray-900 mb-6">Envie uma Mensagem</h2>
            
            <form @submit.prevent="submitForm" class="space-y-6">
              <div class="grid md:grid-cols-2 gap-6">
                <BaseInput
                  v-model="form.name"
                  label="Nome Completo"
                  required
                  :error="errors.name"
                />
                <BaseInput
                  v-model="form.email"
                  type="email"
                  label="E-mail"
                  required
                  :error="errors.email"
                />
              </div>
              
              <div class="grid md:grid-cols-2 gap-6">
                <BaseInput
                  v-model="form.phone"
                  label="Telefone"
                  required
                  :error="errors.phone"
                />
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-1">
                    Assunto <span class="text-red-500">*</span>
                  </label>
                  <select
                    v-model="form.subject"
                    required
                    class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Selecione um assunto</option>
                    <option value="orcamento">Solicitação de Orçamento</option>
                    <option value="duvida">Dúvida sobre Produto</option>
                    <option value="servico">Informações sobre Serviços</option>
                    <option value="reclamacao">Reclamação</option>
                    <option value="sugestao">Sugestão</option>
                    <option value="outro">Outro</option>
                  </select>
                  <p v-if="errors.subject" class="mt-1 text-sm text-red-600">{{ errors.subject }}</p>
                </div>
              </div>
              
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">
                  Mensagem <span class="text-red-500">*</span>
                </label>
                <textarea
                  v-model="form.message"
                  rows="6"
                  required
                  placeholder="Descreva sua necessidade ou dúvida..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                ></textarea>
                <p v-if="errors.message" class="mt-1 text-sm text-red-600">{{ errors.message }}</p>
              </div>
              
              <div class="flex items-center">
                <input
                  v-model="form.newsletter"
                  type="checkbox"
                  class="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
                />
                <label class="ml-2 text-sm text-gray-600">
                  Quero receber novidades e promoções por e-mail
                </label>
              </div>
              
              <BaseButton
                type="submit"
                variant="primary"
                size="lg"
                :loading="isSubmitting"
                class="w-full md:w-auto"
              >
                Enviar Mensagem
              </BaseButton>
            </form>
          </div>
        </div>
      </div>

      <!-- Map Section -->
      <div class="mt-16">
        <h2 class="text-2xl font-bold text-gray-900 mb-6 text-center">Como Chegar</h2>
        <div class="bg-white rounded-lg shadow-md p-4">
          <div class="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg flex items-center justify-center">
            <div class="text-center">
              <MapPinIcon class="h-12 w-12 text-gray-400 mx-auto mb-2" />
              <p class="text-gray-600">Mapa será carregado aqui</p>
              <p class="text-sm text-gray-500">Rua das Oficinas, 123 - Vila Industrial, São Paulo/SP</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useNotification } from '@/composables/useNotification.js'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import {
  PhoneIcon,
  EnvelopeIcon,
  MapPinIcon,
  ChatBubbleLeftIcon
} from '@heroicons/vue/24/outline'

const { showSuccess, showError } = useNotification()

const isSubmitting = ref(false)
const errors = ref({})

const form = reactive({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
  newsletter: false
})

const validateForm = () => {
  errors.value = {}
  
  if (!form.name.trim()) {
    errors.value.name = 'Nome é obrigatório'
  }
  
  if (!form.email.trim()) {
    errors.value.email = 'E-mail é obrigatório'
  } else if (!/\S+@\S+\.\S+/.test(form.email)) {
    errors.value.email = 'E-mail inválido'
  }
  
  if (!form.phone.trim()) {
    errors.value.phone = 'Telefone é obrigatório'
  }
  
  if (!form.subject) {
    errors.value.subject = 'Assunto é obrigatório'
  }
  
  if (!form.message.trim()) {
    errors.value.message = 'Mensagem é obrigatória'
  }
  
  return Object.keys(errors.value).length === 0
}

const submitForm = async () => {
  if (!validateForm()) {
    showError('Por favor, corrija os erros no formulário')
    return
  }
  
  isSubmitting.value = true
  
  try {
    // Mock API call - replace with actual implementation
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    showSuccess('Mensagem enviada com sucesso! Entraremos em contato em breve.')
    
    // Reset form
    Object.keys(form).forEach(key => {
      if (typeof form[key] === 'boolean') {
        form[key] = false
      } else {
        form[key] = ''
      }
    })
  } catch (error) {
    showError('Erro ao enviar mensagem. Tente novamente.')
  } finally {
    isSubmitting.value = false
  }
}

const openWhatsApp = () => {
  const message = encodeURIComponent('Olá! Gostaria de mais informações sobre os produtos e serviços da LubriBand.')
  window.open(`https://wa.me/5511999999999?text=${message}`, '_blank')
}
</script>
