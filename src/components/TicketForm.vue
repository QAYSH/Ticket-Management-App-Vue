<template>
  <form @submit.prevent="handleSubmit" class="w-full max-w-lg mx-auto px-4 sm:px-6 md:px-8 py-6 bg-background rounded-2xl shadow-sm space-y-6">
    <div class="space-y-2">
      <label for="title" class="form-label">
        Title <span class="text-destructive">*</span>
      </label>
      <input
        id="title"
        type="text"
        v-model="title"
        placeholder="Enter ticket title"
        :class="['form-input', errors.title ? 'border-destructive' : '']"
       :aria-invalid="!!errors.title"
      />
      <p v-if="errors.title" class="form-error">{{ errors.title }}</p>
    </div>

    <div class="space-y-2">
      <label for="description" class="form-label">Description</label>
      <textarea
        id="description"
        v-model="description"
        placeholder="Enter ticket description"
        rows="4"
        class="form-input"
        maxlength="1000"
      ></textarea>
      <p class="text-xs text-muted-foreground">
        {{ description.length }}/1000 characters
      </p>
    </div>

    <div class="space-y-2">
      <label for="status" class="form-label">
        Status <span class="text-destructive">*</span>
      </label>
      <select
        id="status"
        v-model="status"
        :class="['form-input', errors.status ? 'border-destructive' : '']"
        :aria-invalid="!!errors.status"
      >
        <option value="" disabled>Select status</option>
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>
      <p v-if="errors.status" class="form-error">{{ errors.status }}</p>
    </div>

    <div class="flex flex-col sm:flex-row gap-3 justify-end pt-4">
      <button type="button" @click="$emit('cancel')" class="border border-input bg-background hover:bg-accent hover:text-accent-foreground px-4 py-2 rounded-md font-medium transition-colors w-full sm:w-auto">
        Cancel
      </button>
      <button type="submit" class="bg-primary text-primary-foreground px-4 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors w-full sm:w-auto">
        {{ ticket ? 'Update Ticket' : 'Create Ticket' }}
      </button>
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, reactive, watch } from 'vue'
import type { Ticket, TicketStatus } from '@/types/ticket'

interface Props {
  ticket?: Ticket
}

interface Emits {
  (e: 'submit', data: { title: string; description: string; status: TicketStatus }): void
  (e: 'cancel'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const title = ref('')
const description = ref('')
const status = ref<TicketStatus>('open')
const errors = reactive<{ title?: string; status?: string }>({})

// Initialize form with ticket data if editing
watch(() => props.ticket, (newTicket) => {
  if (newTicket) {
    title.value = newTicket.title
    description.value = newTicket.description
    status.value = newTicket.status
  } else {
    // Reset form for new ticket
    title.value = ''
    description.value = ''
    status.value = 'open'
  }
}, { immediate: true })

const validate = (): boolean => {
  errors.title = ''
  errors.status = ''

  if (!title.value.trim()) {
    errors.title = 'Title is required'
  } else if (title.value.length > 200) {
    errors.title = 'Title must be less than 200 characters'
  }

  if (!status.value) {
    errors.status = 'Status is required'
  }

  return !errors.title && !errors.status
}

const handleSubmit = () => {
  if (!validate()) {
    return
  }

  emit('submit', {
    title: title.value.trim(),
    description: description.value.trim(),
    status: status.value
  })
}
</script>