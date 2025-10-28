<template>
  <div class="bg-card rounded-xl p-6 shadow-md border border-border hover:shadow-lg transition-shadow duration-300 group">
    <div class="flex items-start justify-between gap-2 mb-4">
      <h3 class="text-lg font-semibold line-clamp-2">{{ ticket.title }}</h3>
      <span 
        :class="['px-3 py-1 rounded-full text-sm font-medium text-white', statusClasses[ticket.status]]"
      >
        {{ statusLabels[ticket.status] }}
      </span>
    </div>
    
    <p class="text-muted-foreground line-clamp-3 mb-4">
      {{ ticket.description || 'No description provided' }}
    </p>
    
    <div class="flex items-center justify-between text-sm text-muted-foreground">
      <div>
        <p>Created: {{ formatDate(ticket.createdAt) }}</p>
        <p v-if="ticket.updatedAt !== ticket.createdAt">
          Updated: {{ formatDate(ticket.updatedAt) }}
        </p>
      </div>
      <div class="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          @click="$emit('edit', ticket)"
          class="p-2 border border-input rounded-md hover:bg-accent"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
          </svg>
        </button>
        <button 
          @click="$emit('delete', ticket.id)"
          class="p-2 border border-input rounded-md hover:bg-destructive hover:text-destructive-foreground"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Ticket } from '@/types/ticket'

defineProps<{
  ticket: Ticket
}>()

defineEmits<{
  edit: [ticket: Ticket]
  delete: [id: string]
}>()

const statusLabels = {
  open: 'Open',
  in_progress: 'In Progress',
  closed: 'Closed'
}

const statusClasses = {
  open: 'bg-status-open',
  in_progress: 'bg-status-in-progress',
  closed: 'bg-status-closed'
}

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}
</script>