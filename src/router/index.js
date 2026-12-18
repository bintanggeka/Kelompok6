import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import PackagesView from '../views/PackagesView.vue'
import TripDetailView from '../views/TripDetailView.vue'
import GalleryView from '../views/GalleryView.vue'
import TestimonialsView from '../views/TestimonialsView.vue'
import AboutView from '../views/AboutView.vue'
import AdminView from '../views/AdminView.vue'

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior() {
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: HomeView },
    { path: '/paket', name: 'packages', component: PackagesView },
    { path: '/paket/:id', name: 'trip-detail', component: TripDetailView },
    { path: '/galeri', name: 'gallery', component: GalleryView },
    { path: '/testimoni', name: 'testimonials', component: TestimonialsView },
    { path: '/tentang', name: 'about', component: AboutView },
    { path: '/admin', name: 'admin', component: AdminView },
  ],
})

export default router
