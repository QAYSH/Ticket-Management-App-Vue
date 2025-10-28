import { ref, computed } from 'vue'
import type { Ticket, TicketStatus } from '@/types/ticket'
import { useToast } from './useToast'

const TICKETS_KEY = 'ticketapp_tickets'

export function useTickets() {
  const tickets = ref<Ticket[]>([])
  const loading = ref(true)
  const { success, error } = useToast()

  // Load tickets from localStorage
  const loadTickets = () => {
    try {
      const storedTickets = localStorage.getItem(TICKETS_KEY)
      if (storedTickets) {
        tickets.value = JSON.parse(storedTickets)
      }
    } catch (err) {
      console.error('Failed to load tickets:', err)
      error('Failed to load tickets', 'Please refresh the page and try again.')
    } finally {
      loading.value = false
    }
  }

  // Save tickets to localStorage
  const saveTickets = (newTickets: Ticket[]) => {
    try {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(newTickets))
      tickets.value = newTickets
    } catch (err) {
      console.error('Failed to save tickets:', err)
      error('Failed to save changes', 'Please try again.')
    }
  }

  // Initialize
  loadTickets()

  const createTicket = (ticketData: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTicket: Ticket = {
      ...ticketData,
      id: `ticket-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    const updatedTickets = [...tickets.value, newTicket]
    saveTickets(updatedTickets)
    success('Ticket created successfully')
    return newTicket
  }

  const updateTicket = (id: string, updates: Partial<Ticket>) => {
    const updatedTickets = tickets.value.map(ticket =>
      ticket.id === id
        ? { ...ticket, ...updates, updatedAt: new Date().toISOString() }
        : ticket
    )
    saveTickets(updatedTickets)
    success('Ticket updated successfully')
  }

  const deleteTicket = (id: string) => {
    const updatedTickets = tickets.value.filter(ticket => ticket.id !== id)
    saveTickets(updatedTickets)
    success('Ticket deleted successfully')
  }

  const getTicketById = (id: string) => {
    return tickets.value.find(ticket => ticket.id === id)
  }

  const getTicketsByStatus = (status: TicketStatus) => {
    return tickets.value.filter(ticket => ticket.status === status)
  }

  // Computed properties for stats
  const totalTickets = computed(() => tickets.value.length)
  const openTickets = computed(() => getTicketsByStatus('open').length)
  const inProgressTickets = computed(() => getTicketsByStatus('in_progress').length)
  const closedTickets = computed(() => getTicketsByStatus('closed').length)

  return {
    tickets: computed(() => tickets.value),
    loading: computed(() => loading.value),
    totalTickets,
    openTickets,
    inProgressTickets,
    closedTickets,
    createTicket,
    updateTicket,
    deleteTicket,
    getTicketById,
    getTicketsByStatus
  }
}