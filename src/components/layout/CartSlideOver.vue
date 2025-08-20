<template>
  <!-- Cart Slide Over -->
  <TransitionRoot as="template" :show="cartStore.isOpen">
    <Dialog as="div" class="relative z-50" @close="cartStore.toggleCart()">
      <TransitionChild
        as="template"
        enter="ease-in-out duration-500"
        enter-from="opacity-0"
        enter-to="opacity-100"
        leave="ease-in-out duration-500"
        leave-from="opacity-100"
        leave-to="opacity-0"
      >
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" />
      </TransitionChild>

      <div class="fixed inset-0 overflow-hidden">
        <div class="absolute inset-0 overflow-hidden">
          <div class="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
            <TransitionChild
              as="template"
              enter="transform transition ease-in-out duration-500 sm:duration-700"
              enter-from="translate-x-full"
              enter-to="translate-x-0"
              leave="transform transition ease-in-out duration-500 sm:duration-700"
              leave-from="translate-x-0"
              leave-to="translate-x-full"
            >
              <DialogPanel class="pointer-events-auto w-screen max-w-md">
                <div class="flex h-full flex-col overflow-y-scroll bg-white shadow-xl">
                  <!-- Header -->
                  <div class="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
                    <div class="flex items-start justify-between">
                      <DialogTitle class="text-lg font-medium text-gray-900">
                        Carrinho de Compras
                      </DialogTitle>
                      <div class="ml-3 flex h-7 items-center">
                        <button
                          type="button"
                          class="-m-2 p-2 text-gray-400 hover:text-gray-500"
                          @click="cartStore.toggleCart()"
                        >
                          <span class="sr-only">Fechar carrinho</span>
                          <XMarkIcon class="h-6 w-6" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <!-- Cart Items -->
                    <div class="mt-8">
                      <div class="flow-root">
                        <ul role="list" class="-my-6 divide-y divide-gray-200">
                          <li v-for="item in cartStore.items" :key="item.id" class="flex py-6">
                            <div class="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                              <img
                                :src="item.image"
                                :alt="item.name"
                                class="h-full w-full object-cover object-center"
                              />
                            </div>

                            <div class="ml-4 flex flex-1 flex-col">
                              <div>
                                <div class="flex justify-between text-base font-medium text-gray-900">
                                  <h3>
                                    <router-link :to="`/produto/${item.id}`" @click="cartStore.toggleCart()">
                                      {{ item.name }}
                                    </router-link>
                                  </h3>
                                  <p class="ml-4">R$ {{ formatPrice(item.price) }}</p>
                                </div>
                                <p class="mt-1 text-sm text-gray-500">{{ item.category }}</p>
                              </div>
                              <div class="flex flex-1 items-end justify-between text-sm">
                                <div class="flex items-center space-x-2">
                                  <button
                                    @click="decreaseQuantity(item)"
                                    class="flex items-center justify-center w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-50"
                                    :disabled="item.quantity <= 1"
                                  >
                                    <MinusIcon class="h-4 w-4" />
                                  </button>
                                  <span class="text-gray-500 min-w-[2rem] text-center">
                                    {{ item.quantity }}
                                  </span>
                                  <button
                                    @click="increaseQuantity(item)"
                                    class="flex items-center justify-center w-8 h-8 rounded-full border border-gray-300 hover:bg-gray-50"
                                  >
                                    <PlusIcon class="h-4 w-4" />
                                  </button>
                                </div>

                                <div class="flex">
                                  <button
                                    type="button"
                                    @click="removeItem(item.id)"
                                    class="font-medium text-red-600 hover:text-red-500"
                                  >
                                    Remover
                                  </button>
                                </div>
                              </div>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>

                    <!-- Empty State -->
                    <div v-if="cartStore.items.length === 0" class="mt-8 text-center">
                      <ShoppingCartIcon class="mx-auto h-12 w-12 text-gray-400" />
                      <h3 class="mt-2 text-sm font-medium text-gray-900">Carrinho vazio</h3>
                      <p class="mt-1 text-sm text-gray-500">
                        Adicione produtos ao seu carrinho para continuar
                      </p>
                      <div class="mt-6">
                        <BaseButton
                          variant="primary"
                          @click="cartStore.toggleCart()"
                        >
                          Continuar Comprando
                        </BaseButton>
                      </div>
                    </div>
                  </div>

                  <!-- Footer -->
                  <div v-if="cartStore.items.length > 0" class="border-t border-gray-200 px-4 py-6 sm:px-6">
                    <div class="flex justify-between text-base font-medium text-gray-900">
                      <p>Subtotal</p>
                      <p>R$ {{ formatPrice(cartStore.totalPrice) }}</p>
                    </div>
                    <p class="mt-0.5 text-sm text-gray-500">
                      Frete e impostos calculados na finalização.
                    </p>
                    <div class="mt-6">
                      <BaseButton
                        variant="primary"
                        size="lg"
                        fullWidth
                        @click="goToCheckout"
                      >
                        Finalizar Compra
                      </BaseButton>
                    </div>
                    <div class="mt-6 flex justify-center text-center text-sm text-gray-500">
                      <p>
                        ou
                        <button
                          type="button"
                          class="font-medium text-primary-600 hover:text-primary-500 ml-1"
                          @click="cartStore.toggleCart()"
                        >
                          Continuar Comprando
                          <span aria-hidden="true"> &rarr;</span>
                        </button>
                      </p>
                    </div>
                  </div>
                </div>
              </DialogPanel>
            </TransitionChild>
          </div>
        </div>
      </div>
    </Dialog>
  </TransitionRoot>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart.js'
import BaseButton from '@/components/ui/BaseButton.vue'
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  TransitionChild,
  TransitionRoot,
} from '@headlessui/vue'
import {
  XMarkIcon,
  ShoppingCartIcon,
  MinusIcon,
  PlusIcon
} from '@heroicons/vue/24/outline'

const router = useRouter()
const cartStore = useCartStore()

const formatPrice = (price) => {
  return new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price)
}

const increaseQuantity = (item) => {
  cartStore.updateQuantity(item.id, item.quantity + 1)
}

const decreaseQuantity = (item) => {
  if (item.quantity > 1) {
    cartStore.updateQuantity(item.id, item.quantity - 1)
  }
}

const removeItem = (itemId) => {
  cartStore.removeItem(itemId)
}

const goToCheckout = () => {
  cartStore.toggleCart()
  router.push('/checkout')
}
</script>
