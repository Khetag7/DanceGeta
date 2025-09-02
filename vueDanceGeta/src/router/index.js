import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import AboutUs from '@/views/DanceGetaViews/AboutUs.vue'
import Services from '@/views/DanceGetaViews/Services.vue'
import Advantages from '@/views/DanceGetaViews/Advantages.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutUs,
    },
    {
      path: '/services',
      name: 'services',
      component: Services,
    },
    {
      path: '/advantages',
      name: 'advantages',
      component: Advantages,
    },
  ],
})

export default router
