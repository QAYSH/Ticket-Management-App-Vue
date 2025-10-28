<template>
  <div class="min-h-screen flex flex-col bg-secondary/30">
    <!-- Header -->
    <header class="bg-card border-b border-border sticky top-0 z-30">
      <div class="container-constrained py-4 px-4 sm:px-6">
        <div class="flex items-center justify-between flex-wrap gap-4">
          <!-- Left Section -->
          <div class="flex items-center gap-3 flex-shrink-0">
            <button
              @click="$router.push('/dashboard')"
              class="btn btn-outline text-sm"
            >
              <svg class="h-4 w-4 mr-1 sm:mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
              </svg>
              <span class="hidden sm:inline">Back</span>
            </button>
            <h1 class="text-xl sm:text-2xl font-bold truncate">Ticket Management</h1>
          </div>

          <!-- Right Section (Desktop) -->
          <div class="hidden sm:flex items-center gap-2">
            <button @click="openCreateForm" class="btn btn-primary">
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
              </svg>
              New Ticket
            </button>
            <button @click="handleLogout" class="btn btn-outline">
              <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
              </svg>
              Logout
            </button>
          </div>

          <!-- Mobile Menu Button -->
          <div class="sm:hidden">
            <button
              @click="mobileMenuOpen = !mobileMenuOpen"
              class="btn btn-outline p-2"
              aria-label="Toggle menu"
            >
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            </button>
          </div>
        </div>

        <!-- Mobile Menu -->
        <div v-if="mobileMenuOpen" class="mt-4 flex flex-col gap-3 sm:hidden">
          <button @click="openCreateForm" class="btn btn-primary">
            <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            New Ticket
          </button>
          <button @click="handleLogout" class="btn btn-outline">
            <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/>
            </svg>
            Logout
          </button>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 py-8 sm:py-12">
      <div class="container-constrained">
        <!-- Tabs - Exactly like React app -->
        <div class="mb-8">
          <div class="grid grid-cols-2 sm:grid-cols-4 max-w-2xl mx-auto gap-1 bg-muted rounded-lg p-1">
            <button
              v-for="tab in tabs"
              :key="tab.value"
              @click="activeTab = tab.value"
              :class="[
                'px-4 py-2 rounded-md text-sm font-medium transition-colors',
                activeTab === tab.value
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              ]"
            >
              {{ tab.label }} ({{ tab.count }})
            </button>
          </div>
        </div>

        <!-- Content -->
        <div v-if="loading" class="text-center py-12">
          <p class="text-muted-foreground">Loading tickets...</p>
        </div>

        <div v-else-if="filteredTickets.length === 0" class="text-center py-12 bg-card rounded-xl border border-border">
          <p class="text-muted-foreground mb-4">
            {{ getEmptyStateMessage() }}
          </p>
          <button 
            v-if="activeTab === 'all'" 
            @click="openCreateForm" 
            class="btn btn-primary"
          >
            <svg class="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
            </svg>
            Create Ticket
          </button>
        </div>

        <div v-else class="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <TicketCard
            v-for="ticket in filteredTickets"
            :key="ticket.id"
            :ticket="ticket"
            @edit="handleEdit"
            @delete="handleDelete"
          />
        </div>
      </div>
    </main>

    <!-- Create/Edit Ticket Modal -->
    <div v-if="isFormOpen" class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" @click="closeForm">
      <div class="bg-background rounded-2xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
        <div class="p-6 border-b border-border">
          <h2 class="text-xl font-semibold">
            {{ editingTicket ? 'Edit Ticket' : 'Create New Ticket' }}
          </h2>
        </div>
        <TicketForm
          :ticket="editingTicket || undefined"
          @submit="handleFormSubmit"
          @cancel="closeForm"
        />
      </div>
    </div>

    <!-- Delete Confirmation Modal -->
    <div v-if="deleteDialogOpen" class="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50" @click="deleteDialogOpen = false">
      <div class="bg-background rounded-2xl shadow-lg max-w-md w-full p-6" @click.stop>
        <h3 class="text-lg font-semibold mb-2">Are you sure?</h3>
        <p class="text-muted-foreground mb-6">
          This action cannot be undone. This will permanently delete the ticket.
        </p>
        <div class="flex gap-3 justify-end">
          <button @click="deleteDialogOpen = false" class="btn btn-outline">
            Cancel
          </button>
          <button @click="confirmDelete" class="btn btn-destructive">
            Delete
          </button>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useTickets } from '@/composables/useTickets'
import TicketCard from '@/components/TicketCard.vue'
import TicketForm from '@/components/TicketForm.vue'
import Footer from '@/components/Footer.vue'
import type { Ticket, TicketStatus } from '@/types/ticket'

const { 
  tickets, 
  loading, 
  createTicket, 
  updateTicket, 
  deleteTicket,
  getTicketsByStatus
} = useTickets()

const isFormOpen = ref(false)
const deleteDialogOpen = ref(false)
const mobileMenuOpen = ref(false)
const editingTicket = ref<Ticket | null>(null)
const ticketToDelete = ref<string | null>(null)
const activeTab = ref<string>('all')
const router = useRouter()

// Computed tabs with counts - Exactly like React app
const tabs = computed(() => [
  { value: 'all', label: 'All', count: tickets.value.length },
  { value: 'open', label: 'Open', count: getTicketsByStatus('open').length },
  { value: 'in_progress', label: 'In Progress', count: getTicketsByStatus('in_progress').length },
  { value: 'closed', label: 'Closed', count: getTicketsByStatus('closed').length }
])

// Filter tickets based on active tab - Exactly like React app
const filteredTickets = computed(() => {
  switch (activeTab.value) {
    case 'open':
      return getTicketsByStatus('open')
    case 'in_progress':
      return getTicketsByStatus('in_progress')
    case 'closed':
      return getTicketsByStatus('closed')
    default:
      return tickets.value
  }
})

const getEmptyStateMessage = () => {
  switch (activeTab.value) {
    case 'all':
      return 'No tickets yet. Create your first ticket to get started!'
    case 'open':
      return 'No open tickets.'
    case 'in_progress':
      return 'No in progress tickets.'
    case 'closed':
      return 'No closed tickets.'
    default:
      return 'No tickets found.'
  }
}

const openCreateForm = () => {
  editingTicket.value = null
  isFormOpen.value = true
  closeMobileMenu()
}

const closeForm = () => {
  isFormOpen.value = false
  editingTicket.value = null
}

const closeMobileMenu = () => {
  mobileMenuOpen.value = false
}

const handleFormSubmit = (data: { title: string; description: string; status: TicketStatus }) => {
  if (editingTicket.value) {
    updateTicket(editingTicket.value.id, data)
  } else {
    createTicket(data)
  }
  closeForm()
}

const handleEdit = (ticket: Ticket) => {
  editingTicket.value = ticket
  isFormOpen.value = true
  closeMobileMenu()
}

const handleDelete = (id: string) => {
  ticketToDelete.value = id
  deleteDialogOpen.value = true
  closeMobileMenu()
}

const confirmDelete = () => {
  if (ticketToDelete.value) {
    deleteTicket(ticketToDelete.value)
    ticketToDelete.value = null
    deleteDialogOpen.value = false
  }
}

const handleLogout = () => {
  localStorage.removeItem('ticketapp_session')
  router.push('/')
}

// Close mobile menu when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (!target.closest('.container-constrained')) {
    closeMobileMenu()
  }
}

onMounted(() => {
  // Check authentication
  const session = localStorage.getItem('ticketapp_session')
  if (!session) {
    router.push('/auth/login')
  }

  // Check if we should open create form from URL
  const urlParams = new URLSearchParams(window.location.search)
  if (urlParams.get('create') === 'true') {
    openCreateForm()
  }

  // Add click outside listener
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  // Remove click outside listener
  document.removeEventListener('click', handleClickOutside)
})
</script>