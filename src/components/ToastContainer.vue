<template>
  <div class="fixed top-4 right-4 z-50 space-y-2 max-w-sm">
    <div
      v-for="toast in toasts"
      :key="toast.id"
      :class="[
        'p-4 rounded-lg shadow-lg border transform transition-all duration-300',
        toastClasses[toast.type || 'info']
      ]"
    >
      <div class="flex items-start justify-between">
        <div class="flex-1">
          <h4 class="font-semibold">{{ toast.title }}</h4>
          <p v-if="toast.description" class="text-sm opacity-90 mt-1">
            {{ toast.description }}
          </p>
        </div>
        <button
          @click="dismiss(toast.id)"
          class="ml-4 opacity-70 hover:opacity-100 transition-opacity"
        >
          <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useToast } from '@/composables/useToast'

const { toasts, dismiss } = useToast()

const toastClasses = {
  success: 'bg-status-open text-white border-status-open/20',
  error: 'bg-destructive text-white border-destructive/20',
  warning: 'bg-status-in-progress text-white border-status-in-progress/20',
  info: 'bg-primary text-white border-primary/20'
}
</script>