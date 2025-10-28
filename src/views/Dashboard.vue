<template>
  <div class="min-h-screen flex flex-col bg-secondary/30">
    <!-- Header -->
    <header class="bg-card border-b border-border">
      <div class="container-constrained py-4">
        <div class="flex items-center justify-between">
          <h1 class="text-2xl font-bold">Dashboard</h1>
          <div class="flex items-center gap-4">
            <p class="text-sm text-muted-foreground hidden sm:block">
              Welcome, <span class="font-medium text-foreground">{{ user?.name }}</span>
            </p>
            <button 
              @click="handleLogout"
              class="btn btn-outline"
            >
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 py-12">
      <div class="container-constrained">
        <!-- Welcome Section -->
        <div class="mb-12">
          <h2 class="text-3xl font-bold mb-2">Welcome back, {{ user?.name }}! 👋</h2>
          <p class="text-muted-foreground">
            Here's an overview of your tickets and their current status
          </p>
        </div>

        <!-- Stats Grid -->
        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <StatCard
            title="Total Tickets"
            :value="totalTickets"
            icon="ticket"
            color="primary"
          />
          <StatCard
            title="Open Tickets"
            :value="openTickets"
            icon="circle-dot"
            color="open"
          />
          <StatCard
            title="In Progress"
            :value="inProgressTickets"
            icon="clock"
            color="in-progress"
          />
          <StatCard
            title="Resolved"
            :value="closedTickets"
            icon="check-circle"
            color="closed"
          />
        </div>

        <!-- Quick Actions -->
        <div class="bg-card rounded-xl p-8 shadow-md border border-border">
          <h3 class="text-xl font-semibold mb-4">Quick Actions</h3>
          <div class="flex flex-col sm:flex-row gap-4">
            <router-link 
              to="/tickets"
              class="btn btn-primary"
            >
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/>
              </svg>
              Manage Tickets
            </router-link>
            <router-link 
              to="/tickets?create=true"
              class="btn btn-outline"
            >
              Create New Ticket
            </router-link>
          </div>
        </div>
      </div>
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { useTickets } from '@/composables/useTickets'
import StatCard from '@/components/StatCard.vue'
import Footer from '@/components/Footer.vue'

const { user, logout } = useAuth()
const { 
  totalTickets, 
  openTickets, 
  inProgressTickets, 
  closedTickets 
} = useTickets()
const router = useRouter()

onMounted(() => {
  // Redirect if not authenticated
  if (!user.value) {
    router.push('/auth/login')
  }
})

const handleLogout = () => {
  logout()
}
</script>