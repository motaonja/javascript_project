import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'
import router from '../router'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const token = ref(localStorage.getItem('token') || '')
  
  const isLoggedIn = computed(() => !!token.value)
  
  async function login(credentials) {
    try {
      const response = await api.post('/api/users/login', credentials)
      if (response.data.token) {
        token.value = response.data.token
        localStorage.setItem('token', response.data.token)
        user.value = response.data.user
        
        // Set authorization header for all future requests
        api.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
        
        return true
      }
      return false
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }
  
  function logout() {
    token.value = ''
    user.value = null
    localStorage.removeItem('token')
    delete api.defaults.headers.common['Authorization']
    router.push('/login')
  }
  
  // If we have a token, set the authorization header
  if (token.value) {
    api.defaults.headers.common['Authorization'] = `Bearer ${token.value}`
  }
  
  return {
    user,
    token,
    isLoggedIn,
    login,
    logout
  }
})