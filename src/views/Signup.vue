<template>
  <div class="min-h-screen flex flex-col">
    <main class="flex-1 flex items-center justify-center bg-secondary/30 py-12 px-4">
      <div class="w-full max-w-md bg-card rounded-xl shadow-lg p-6 border border-border">
        <div class="space-y-1 text-center mb-6">
          <h1 class="text-2xl font-bold">Create an account</h1>
          <p class="text-muted-foreground">
            Enter your details to get started with TickBase
          </p>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-4">
          <div class="space-y-2">
            <label for="name" class="form-label">Name</label>
            <input
              id="name"
              type="text"
              v-model="name"
              placeholder="John Doe"
              class="form-input"
              :class="{ 'border-destructive': errors.name }"
            />
            <p v-if="errors.name" class="form-error">{{ errors.name }}</p>
          </div>

          <div class="space-y-2">
            <label for="email" class="form-label">Email</label>
            <input
              id="email"
              type="email"
              v-model="email"
              placeholder="user@example.com"
              class="form-input"
              :class="{ 'border-destructive': errors.email }"
            />
            <p v-if="errors.email" class="form-error">{{ errors.email }}</p>
          </div>

          <div class="space-y-2">
            <label for="password" class="form-label">Password</label>
            <input
              id="password"
              type="password"
              v-model="password"
              placeholder="At least 6 characters"
              class="form-input"
              :class="{ 'border-destructive': errors.password }"
            />
            <p v-if="errors.password" class="form-error">{{ errors.password }}</p>
          </div>

          <button 
            type="submit" 
            class="btn btn-primary w-full"
          >
            Create Account
          </button>
        </form>

        <div class="mt-6 text-center text-sm">
          <p class="text-muted-foreground">
            Already have an account? 
            <router-link to="/auth/login" class="text-primary hover:underline font-medium ml-1">
              Login
            </router-link>
          </p>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import Footer from '@/components/Footer.vue'

const name = ref('')
const email = ref('')
const password = ref('')
const errors = reactive<{ name?: string; email?: string; password?: string }>({})
const { signup, isAuthenticated } = useAuth()
const router = useRouter()

// Redirect if already authenticated
if (isAuthenticated.value) {
  router.push('/dashboard')
}

const validate = (): boolean => {
  errors.name = ''
  errors.email = ''
  errors.password = ''

  if (!name.value.trim()) {
    errors.name = 'Name is required'
  }

  if (!email.value.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    errors.email = 'Invalid email format'
  }

  if (!password.value) {
    errors.password = 'Password is required'
  } else if (password.value.length < 6) {
    errors.password = 'Password must be at least 6 characters'
  }

  return !errors.name && !errors.email && !errors.password
}

const handleSubmit = async () => {
  if (!validate()) {
    return
  }

  const success = await signup(email.value.trim(), password.value, name.value.trim())
  if (success) {
    router.push('/dashboard')
  } else {
    errors.email = 'An error occurred during signup. Please try again.'
  }
}
</script>