<template>
  <div class="min-h-screen flex flex-col">
    <main class="flex-1 flex items-center justify-center bg-secondary/30 py-12 px-4">
      <div class="w-full max-w-md bg-card rounded-xl shadow-lg p-6 border border-border">
        <div class="space-y-1 text-center mb-6">
          <h1 class="text-2xl font-bold">Welcome back</h1>
          <p class="text-muted-foreground">
            Enter your credentials to access your account
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div class="space-y-2">
            <label for="email" class="form-label">Email</label>
            <input
              id="email"
              type="email"
              v-model="email"
              placeholder="user@example.com"
              class="form-input"
            />
            <p v-if="errors.email" class="form-error">{{ errors.email }}</p>
          </div>

          <div class="space-y-2">
            <label for="password" class="form-label">Password</label>
            <input
              id="password"
              type="password"
              v-model="password"
              placeholder="Enter your password"
              class="form-input"
            />
            <p v-if="errors.password" class="form-error">{{ errors.password }}</p>
          </div>

          <button 
            type="submit" 
            class="btn btn-primary w-full"
          >
            Login
          </button>
        </form>

        <div class="mt-6 text-center text-sm">
          <p class="text-muted-foreground">
            Don't have an account? 
            <router-link to="/auth/signup" class="text-primary hover:underline font-medium ml-1">
              Sign up
            </router-link>
          </p>
        </div>

        <div class="mt-6 p-4 bg-muted rounded-lg">
          <p class="text-xs text-muted-foreground text-center mb-2">Demo credentials:</p>
          <p class="text-xs font-mono text-center">user@example.com / password123</p>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const email = ref('')
const password = ref('')
const errors = reactive<{ email?: string; password?: string }>({})
const { login, isAuthenticated } = useAuth()
const router = useRouter()

// Redirect if already authenticated
if (isAuthenticated.value) {
  router.push('/dashboard')
}

const validate = (): boolean => {
  errors.email = ''
  errors.password = ''

  if (!email.value.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.email = 'Invalid email format'
  }

  if (!password.value) {
    errors.password = 'Password is required'
  }

  return !errors.email && !errors.password
}

const handleSubmit = async () => {
  if (!validate()) {
    return
  }

  const success = await login(email.value.trim(), password.value)
  if (success) {
    router.push('/dashboard')
  } else {
    errors.email = 'Invalid credentials. Please try again.'
  }
}
</script>