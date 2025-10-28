<template>
  <div class="min-h-screen flex flex-col">
    <!-- Hero Section -->
    <section class="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5">
      <!-- Fixed wave background with actual image -->
      <div
        class="absolute inset-0 opacity-20 z-0"
        :style="waveBackgroundStyle"
      />
      
      <!-- Decorative circles - exactly like React app -->
      <div class="absolute top-20 right-10 w-48 h-48 sm:w-64 sm:h-64 bg-primary/30 rounded-full z-10 animate-float-slow" />
      <div class="hidden md:block absolute bottom-20 left-10 w-72 h-72 sm:w-48 sm:h-48 bg-accent/40 rounded-full z-10 animate-float" />

      <!-- Content -->
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-20 py-20 md:py-32">
        <div class="max-w-3xl mx-auto text-center">
          <h1 class="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            TickBase
          </h1>
          <p class="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-6 sm:mb-8">
            Streamline your workflow with powerful, intuitive ticket management
          </p>
          <p class="text-sm sm:text-base md:text-lg text-muted-foreground mb-8 sm:mb-12 max-w-2xl mx-auto">
            Organize, track, and resolve issues faster. Perfect for teams of all sizes looking to boost productivity and collaboration.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link 
              to="/auth/signup" 
              class="btn btn-primary text-base sm:text-lg px-6 sm:px-8 py-3"
            >
              Get Started
            </router-link>
            <router-link 
              to="/auth/login" 
              class="btn btn-outline text-base sm:text-lg px-6 sm:px-8 py-3"
            >
              Login
            </router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 sm:py-20 bg-secondary/30">
      <div class="container mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10 sm:mb-12">
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Why Choose TickBase?</h2>
          <p class="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage tickets efficiently and effectively
          </p>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(feature, index) in features"
            :key="index"
            class="bg-card rounded-xl p-5 sm:p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-border text-center sm:text-left"
          >
            <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3 sm:mb-4 mx-auto sm:mx-0">
              <!-- Inline SVG icons -->
              <svg v-if="feature.icon === 'zap'" class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z"/>
              </svg>
              <svg v-else-if="feature.icon === 'shield'" class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
              </svg>
              <svg v-else-if="feature.icon === 'users'" class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"/>
              </svg>
              <svg v-else-if="feature.icon === 'check-circle'" class="h-6 w-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <h3 class="text-lg sm:text-xl font-semibold mb-2">{{ feature.title }}</h3>
            <p class="text-sm sm:text-base text-muted-foreground">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 sm:py-20 relative overflow-hidden">
      <div class="absolute top-0 right-0 w-48 sm:w-64 h-48 sm:h-64 bg-primary/5 rounded-full blur-3xl" />
      <div class="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div class="bg-gradient-to-r from-primary to-accent rounded-2xl p-8 sm:p-12 text-center text-white shadow-2xl">
          <h2 class="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
            Ready to Transform Your Workflow?
          </h2>
          <p class="text-base sm:text-lg mb-6 sm:mb-8 opacity-90 max-w-2xl mx-auto">
            Join thousands of teams already using TickBase to manage their tickets efficiently
          </p>
          <router-link 
            to="/auth/signup" 
            class="btn btn-secondary text-base sm:text-lg px-6 sm:px-8 py-3"
          >
            Start Free Today
          </router-link>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import Footer from '@/components/Footer.vue'
import waveBackground from '@/assets/images/wave-background.jpg'

// Create the background style with the imported image
const waveBackgroundStyle = computed(() => ({
  backgroundImage: `url(${waveBackground})`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat'
}))

// Simplified features array with icon identifiers
const features = [
  {
    icon: 'zap',
    title: 'Lightning Fast',
    description: 'Create and manage tickets in seconds with our intuitive interface',
  },
  {
    icon: 'shield',
    title: 'Secure & Reliable',
    description: 'Your data is protected with industry-standard security measures',
  },
  {
    icon: 'users',
    title: 'Team Collaboration',
    description: 'Work together seamlessly with real-time updates and notifications',
  },
  {
    icon: 'check-circle',
    title: 'Track Progress',
    description: 'Monitor ticket status from creation to resolution with ease',
  },
]
</script>