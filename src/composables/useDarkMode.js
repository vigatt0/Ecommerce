import { ref, computed, watch } from 'vue'
import { useLocalStorage } from '@vueuse/core'

// Dark mode state - persisted in localStorage
const isDark = useLocalStorage('lubriband-dark-mode', false)

export function useDarkMode() {
  // Toggle dark mode
  const toggleDark = () => {
    isDark.value = !isDark.value
  }

  // Set specific mode
  const setDark = (value) => {
    isDark.value = value
  }

  // Computed properties
  const darkMode = computed(() => isDark.value)
  const lightMode = computed(() => !isDark.value)

  // Watch for changes and update document class
  watch(isDark, (newValue) => {
    if (newValue) {
      document.documentElement.classList.add('dark')
      document.documentElement.classList.remove('light')
    } else {
      document.documentElement.classList.remove('dark')
      document.documentElement.classList.add('light')
    }
  }, { immediate: true })

  return {
    isDark: darkMode,
    isLight: lightMode,
    toggleDark,
    setDark
  }
}