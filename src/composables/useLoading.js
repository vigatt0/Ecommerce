import { ref } from 'vue'

export function useLoading() {
  const isLoading = ref(false)
  const error = ref(null)

  const withLoading = async (asyncFunction) => {
    isLoading.value = true
    error.value = null
    
    try {
      const result = await asyncFunction()
      return result
    } catch (err) {
      error.value = err.message || 'Ocorreu um erro inesperado'
      throw err
    } finally {
      isLoading.value = false
    }
  }

  const setLoading = (value) => {
    isLoading.value = value
  }

  const setError = (value) => {
    error.value = value
  }

  const clearError = () => {
    error.value = null
  }

  return {
    isLoading,
    error,
    withLoading,
    setLoading,
    setError,
    clearError
  }
}
