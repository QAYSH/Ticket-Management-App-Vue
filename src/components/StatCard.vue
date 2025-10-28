<template>
  <div class="bg-card rounded-xl p-6 shadow-md border border-border hover:shadow-lg transition-shadow duration-300">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm font-medium text-muted-foreground mb-1">{{ title }}</p>
        <p class="text-3xl font-bold">{{ value }}</p>
      </div>
      <div :class="['p-3 rounded-lg', colorClasses[color]]">
        <!-- Inline SVG icons based on icon prop -->
        <svg v-if="icon === 'ticket'" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"/>
        </svg>
        <svg v-else-if="icon === 'circle-dot'" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <svg v-else-if="icon === 'clock'" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <svg v-else-if="icon === 'check-circle'" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
        </svg>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  title: string
  value: number
  icon: string
  color: 'primary' | 'open' | 'in-progress' | 'closed'
}

defineProps<Props>()

const colorClasses = {
  primary: 'bg-primary/10 text-primary',
  open: 'bg-status-open/10 text-status-open',
  'in-progress': 'bg-status-in-progress/10 text-status-in-progress',
  closed: 'bg-status-closed/10 text-status-closed'
}
</script>