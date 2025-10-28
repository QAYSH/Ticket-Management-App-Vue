import { ref } from 'vue'

export interface Toast {
  id: string
  title: string
  description?: string
  type?: 'success' | 'error' | 'warning' | 'info'
  duration?: number
}

const toasts = ref<Toast[]>([])

export function useToast() {
  const toast = (options: Omit<Toast, 'id'>) => {
    const id = Math.random().toString(36).substr(2, 9)
    const toastObj: Toast = { 
      id, 
      type: 'info',
      duration: 5000,
      ...options 
    }
    
    toasts.value.push(toastObj)
    
    // Auto remove after duration
    if (toastObj.duration !== 0) {
      setTimeout(() => {
        dismiss(id)
      }, toastObj.duration)
    }
    
    return id
  }

  const dismiss = (id: string) => {
    toasts.value = toasts.value.filter(toast => toast.id !== id)
  }

  const success = (title: string, description?: string) => 
    toast({ title, description, type: 'success' })
  
  const error = (title: string, description?: string) => 
    toast({ title, description, type: 'error' })
  
  const warning = (title: string, description?: string) => 
    toast({ title, description, type: 'warning' })
  
  const info = (title: string, description?: string) => 
    toast({ title, description, type: 'info' })

  return {
    toasts,
    toast,
    dismiss,
    success,
    error,
    warning,
    info
  }
}