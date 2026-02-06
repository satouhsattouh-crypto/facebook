import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { createPinia } from 'pinia'
import App from './App.vue'
import Home from './views/Home.vue'
import Profile from './views/Profile.vue'
import Friends from './views/Friends.vue'
import Chat from './views/Chat.vue'
import Login from './views/Login.vue'

const routes = [
  { path: '/login', component: Login },
  { path: '/', component: Home },
  { path: '/profile/:id', component: Profile },
  { path: '/friends', component: Friends },
  { path: '/chat', component: Chat }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const pinia = createPinia()
const app = createApp(App)

app.use(pinia)
app.use(router)
app.mount('#app')
