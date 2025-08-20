<template>
  <div id="app">
    <AppHeader />
    <router-view />
    <AppFooter />
    <CartSlideOver />
  </div>
</template>

<script setup>
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import CartSlideOver from '@/components/layout/CartSlideOver.vue'
</script>

<style>
/* Import Google Fonts */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700;800&display=swap');

html {
  scroll-behavior: smooth;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  margin: 0;
  padding: 0;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  @apply bg-gray-100 dark:bg-dark-200;
}

::-webkit-scrollbar-thumb {
  @apply bg-primary-400 dark:bg-primary-600 rounded-full;
}

::-webkit-scrollbar-thumb:hover {
  @apply bg-primary-600 dark:bg-primary-400;
}

/* Improved focus styles */
*:focus {
  outline: 2px solid theme('colors.primary.500');
  outline-offset: 2px;
}

/* Toast customizations */
.Vue-Toastification__toast {
  font-family: 'Inter', sans-serif;
}

.Vue-Toastification__toast--success {
  background-color: #10b981;
}

.Vue-Toastification__toast--error {
  background-color: #ef4444;
}

.Vue-Toastification__toast--warning {
  background-color: #f59e0b;
}

.Vue-Toastification__toast--info {
  background-color: #3b82f6;
}

/* Dark mode transition */
* {
  transition: background-color 0.3s ease, color 0.3s ease, border-color 0.3s ease;
}

/* Print styles */
@media print {
  .no-print {
    display: none !important;
  }
}
</style>
