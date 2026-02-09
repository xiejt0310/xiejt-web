import { createRouter, createWebHistory } from 'vue-router'
import MainView from '../views/MainView.vue'
import QuanyouView from '../views/QuanyouView.vue'
import KelaifuView from '../views/KelaifuView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'main',
      component: MainView,
    },
    {
      path: '/quanyou',
      name: 'quanyou',
      component: QuanyouView,
    },
    {
      path: '/kelaifu',
      name: 'kelaifu',
      component: KelaifuView,
    },
  ],
})

export default router
