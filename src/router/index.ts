import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '@/views/LandingPage.vue'
import Login from '@/views/LoginPage.vue'
import Signup from '@/views/Signup.vue'
import Dashboard from '@/views/Dashboard.vue'
import Tickets from '@/views/Tickets.vue'
import NotFound from '@/views/NotFound.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: LandingPage
  },
  {
    path: '/auth/login',
    name: 'Login',
    component: Login
  },
  {
    path: '/auth/signup', 
    name: 'Signup',
    component: Signup
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard
  },
  {
    path: '/tickets',
    name: 'Tickets',
    component: Tickets
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Route guard for authentication
router.beforeEach((to, from, next) => {
  const isAuthenticated = !!localStorage.getItem('ticketapp_session')
  
  // If trying to access protected routes without auth, redirect to login
  if (to.path === '/dashboard' || to.path === '/tickets') {
    if (!isAuthenticated) {
      next('/auth/login')
      return
    }
  }

  // If already authenticated and trying to access login/signup, redirect to dashboard
  if ((to.path === '/auth/login' || to.path === '/auth/signup') && isAuthenticated) {
    next('/dashboard')
    return
  }

  next()
})

export default router