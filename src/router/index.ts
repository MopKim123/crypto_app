import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../views/Dashboard.vue' 
import Portfolio from '../views/Portfolio.vue'

const routes = [
    { path: '/', name: 'Dashboard', component: Dashboard }, 
    { path: '/portfolio', name: 'Portfolio', component: Portfolio }, 
]

const router = createRouter({
    history: createWebHistory(),
    routes
})

export default router
