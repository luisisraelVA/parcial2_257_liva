import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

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
      component: () => import('../views/AboutView.vue'),
    },
    {
      path: '/programa',
      name: 'programa',
      component: () => import('../views/ProgramaView.vue'),
    },
    {
      path: '/nivelAcademico',
      name: 'nivelAcademico',
      component: () => import('../views/NivelAcademicoView.vue'),
    },
  ],
})

export default router
