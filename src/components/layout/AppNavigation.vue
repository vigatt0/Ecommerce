<template>
  <header 
    :class="[
      'fixed top-0 w-full z-50 transition-all duration-500',
      isScrolled 
        ? 'bg-white/80 dark:bg-dark-50/80 backdrop-blur-lg shadow-soft border-b border-gray-200/50 dark:border-dark-200/50' 
        : 'bg-transparent'
    ]"
  >
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <a 
            href="#"
            @click="scrollToTop"
            class="flex items-center space-x-2 group"
          >
            <div class="w-10 h-10 bg-gradient-to-br from-primary-600 to-secondary-900 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-all duration-300 shadow-soft">
              <span class="text-secondary-900 font-bold text-lg">LB</span>
            </div>
            <span class="hidden sm:block text-xl font-display font-bold text-gray-900 dark:text-white group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
              LubriBand
            </span>
          </a>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:block">
          <div class="flex items-center space-x-8">
            <a
              v-for="item in navigation"
              :key="item.name"
              :href="item.href"
              @click="scrollToSection($event, item.href)"
              :class="[
                'relative px-3 py-2 text-sm font-medium transition-all duration-300 group',
                activeSection === item.href.slice(1)
                  ? 'text-primary-600 dark:text-primary-400'
                  : 'text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400'
              ]"
            >
              {{ item.name }}
              <span 
                :class="[
                  'absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-primary-600 to-accent-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left',
                  activeSection === item.href.slice(1) && 'scale-x-100'
                ]"
              ></span>
            </a>
          </div>
        </div>

        <!-- Actions (Dark Mode + Mobile Menu) -->
        <div class="flex items-center space-x-4">
          <!-- Dark Mode Toggle -->
          <button
            @click="toggleDark"
            class="p-2 rounded-lg bg-gray-100 dark:bg-dark-200 hover:bg-gray-200 dark:hover:bg-dark-300 transition-all duration-300 transform hover:scale-110"
            :title="isDark ? 'Ativar modo claro' : 'Ativar modo escuro'"
          >
            <Transition name="rotate" mode="out-in">
              <SunIcon v-if="isDark" class="w-5 h-5 text-yellow-500" />
              <MoonIcon v-else class="w-5 h-5 text-gray-700" />
            </Transition>
          </button>

          <!-- Mobile Menu Button -->
          <button
            @click="toggleMobileMenu"
            class="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-dark-200 hover:bg-gray-200 dark:hover:bg-dark-300 transition-all duration-300 transform hover:scale-110"
          >
            <Transition name="rotate" mode="out-in">
              <XMarkIcon v-if="isMobileMenuOpen" class="w-6 h-6 text-gray-700 dark:text-gray-300" />
              <Bars3Icon v-else class="w-6 h-6 text-gray-700 dark:text-gray-300" />
            </Transition>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <Transition
        enter-active-class="transition duration-300 ease-out"
        enter-from-class="transform -translate-y-full opacity-0"
        enter-to-class="transform translate-y-0 opacity-100"
        leave-active-class="transition duration-200 ease-in"
        leave-from-class="transform translate-y-0 opacity-100"
        leave-to-class="transform -translate-y-full opacity-0"
      >
        <div 
          v-show="isMobileMenuOpen"
          class="md:hidden absolute top-full left-0 right-0 bg-white/95 dark:bg-dark-50/95 backdrop-blur-lg border-b border-gray-200 dark:border-dark-200 shadow-soft"
        >
          <div class="px-4 py-6 space-y-4">
            <a
              v-for="item in navigation"
              :key="item.name"
              :href="item.href"
              @click="scrollToSection($event, item.href, true)"
              :class="[
                'block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300',
                activeSection === item.href.slice(1)
                  ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-soft'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-200 hover:text-primary-600 dark:hover:text-primary-400'
              ]"
            >
              {{ item.name }}
            </a>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useDarkMode } from '@/composables/useDarkMode'
import { useAnimations } from '@/composables/useAnimations'

// Icons
const SunIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`
}

const MoonIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`
}

const Bars3Icon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" /></svg>`
}

const XMarkIcon = {
  template: `<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>`
}

// Composables
const { isDark, toggleDark } = useDarkMode()
const { scrollTo } = useAnimations()

// Component state
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)
const activeSection = ref('')

// Navigation items
const navigation = [
  { name: 'Início', href: '#hero' },
  { name: 'Sobre', href: '#about' },
  { name: 'Projetos', href: '#projects' },
  { name: 'Contato', href: '#contact' },
]

// Methods
const handleScroll = () => {
  isScrolled.value = window.scrollY > 50

  // Update active section based on scroll position
  const sections = ['hero', 'about', 'projects', 'contact']
  const scrollPos = window.scrollY + 100

  for (const section of sections) {
    const element = document.getElementById(section)
    if (element) {
      const offsetTop = element.offsetTop
      const offsetBottom = offsetTop + element.offsetHeight

      if (scrollPos >= offsetTop && scrollPos < offsetBottom) {
        activeSection.value = section
        break
      }
    }
  }
}

const scrollToTop = (event) => {
  event.preventDefault()
  window.scrollTo({ top: 0, behavior: 'smooth' })
  activeSection.value = 'hero'
}

const scrollToSection = (event, href, closeMobile = false) => {
  event.preventDefault()
  
  if (closeMobile) {
    isMobileMenuOpen.value = false
  }
  
  const target = href.startsWith('#') ? href : `#${href}`
  scrollTo(target)
  
  // Update active section
  activeSection.value = target.slice(1)
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

// Close mobile menu when clicking outside
const handleClickOutside = (event) => {
  if (isMobileMenuOpen.value && !event.target.closest('nav')) {
    isMobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  document.addEventListener('click', handleClickOutside)
  
  // Set initial active section
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  document.removeEventListener('click', handleClickOutside)
})
</script>

<style scoped>
.rotate-enter-active,
.rotate-leave-active {
  transition: all 0.3s ease;
}

.rotate-enter-from {
  opacity: 0;
  transform: rotate(-180deg);
}

.rotate-leave-to {
  opacity: 0;
  transform: rotate(180deg);
}
</style>