import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

import Home from './pages/Home.vue'
import Player from './pages/Player.vue'
import Schedule from './pages/Schedule.vue'
import Standings from './pages/Standings.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', component: Home },
    { path: '/player', component: Player },
    { path: '/schedule', component: Schedule },
    { path: '/standings', component: Standings },
  ],
})

createApp(App).use(router).mount('#app')
