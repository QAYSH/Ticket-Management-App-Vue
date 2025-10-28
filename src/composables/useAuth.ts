import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import type { User, LoginRequest, SignupRequest } from '@/types/auth'

const SESSION_KEY = 'ticketapp_session'
const USERS_KEY = 'ticketapp_users'

// Initialize demo user
const initializeDemoUser = () => {
  try {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    const demoUserExists = users.some((u: any) => u.email === 'user@example.com')
    
    if (!demoUserExists) {
      users.push({
        email: 'user@example.com',
        password: 'password123',
        name: 'Demo User'
      })
      localStorage.setItem(USERS_KEY, JSON.stringify(users))
    }
  } catch (error) {
    console.error('Failed to initialize demo user:', error)
  }
}

// Call initialization
initializeDemoUser()

export function useAuth() {
  const user = ref<User | null>(null)
  const loading = ref(true)
  const router = useRouter()

  // Computed property for authentication status
  const isAuthenticated = computed(() => !!user.value)

  // Check authentication on startup
  const checkAuth = (): boolean => {
    try {
      const session = localStorage.getItem(SESSION_KEY)
      if (session) {
        const userData = JSON.parse(session)
        user.value = userData
        return true
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem(SESSION_KEY)
    }
    user.value = null
    loading.value = false
    return false
  }

  // Initialize auth check
  checkAuth()

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Validate input
      if (!email || !password) {
        return false
      }

      const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
      const foundUser = users.find((u: any) => u.email === email && u.password === password)

      if (foundUser) {
        const userData = { email: foundUser.email, name: foundUser.name }
        localStorage.setItem(SESSION_KEY, JSON.stringify(userData))
        user.value = userData
        return true
      } else {
        return false
      }
    } catch (error) {
      console.error('Login error:', error)
      return false
    }
  }

  const signup = async (email: string, password: string, name: string): Promise<boolean> => {
    try {
      // Validate input
      if (!email || !password || !name) {
        return false
      }

      if (password.length < 6) {
        return false
      }

      const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
      
      // Check if user already exists
      if (users.some((u: any) => u.email === email)) {
        return false
      }

      // Add new user
      const newUser = { email, password, name }
      users.push(newUser)
      localStorage.setItem(USERS_KEY, JSON.stringify(users))

      // Auto login
      const userData = { email, name }
      localStorage.setItem(SESSION_KEY, JSON.stringify(userData))
      user.value = userData
      return true
    } catch (error) {
      console.error('Signup error:', error)
      return false
    }
  }

  const logout = () => {
    localStorage.removeItem(SESSION_KEY)
    user.value = null
    router.push('/')
  }

  return {
    user,
    isAuthenticated,
    loading,
    login,
    signup,
    logout,
    checkAuth
  }
}