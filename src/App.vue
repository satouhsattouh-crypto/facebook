<template>
  <div class="app-container">
    <nav class="navbar" v-if="isLoggedIn">
      <div class="nav-content">
        <div class="logo">📘 Instabook</div>
        <ul class="nav-links">
          <li><router-link to="/">الرئيسية</router-link></li>
          <li><router-link to="/friends">الأصدقاء</router-link></li>
          <li><router-link to="/chat">الدردشة</router-link></li>
          <li><router-link :to="`/profile/${currentUser.id}`">ملفي الشخصي</router-link></li>
          <li class="notifications">
            <span class="bell">🔔</span>
            <span class="notification-badge" v-if="notifications.length">{{ notifications.length }}</span>
          </li>
          <li><button @click="logout" class="logout-btn">تسجيل خروج</button></li>
        </ul>
      </div>
    </nav>
    <router-view />
  </div>
</template>

<script>
import { useUserStore } from './stores/userStore'
import { useNotificationStore } from './stores/notificationStore'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

export default {
  name: 'App',
  setup() {
    const userStore = useUserStore()
    const notificationStore = useNotificationStore()
    const router = useRouter()

    const isLoggedIn = computed(() => userStore.currentUser !== null)
    const currentUser = computed(() => userStore.currentUser)
    const notifications = computed(() => notificationStore.notifications)

    const logout = () => {
      userStore.logout()
      router.push('/login')
    }

    return {
      isLoggedIn,
      currentUser,
      notifications,
      logout
    }
  }
}
</script>

<style scoped>
.app-container {
  min-height: 100vh;
}

.navbar {
  background-color: #fff;
  border-bottom: 1px solid #ddd;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.nav-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: #1877f2;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 30px;
  align-items: center;
}

.nav-links a {
  text-decoration: none;
  color: #65676b;
  font-weight: 500;
  transition: color 0.3s;
}

.nav-links a:hover {
  color: #1877f2;
}

.notifications {
  position: relative;
  cursor: pointer;
}

.notification-badge {
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: #f02849;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
}

.logout-btn {
  padding: 8px 16px;
  background-color: #e4e6eb;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  transition: background-color 0.3s;
}

.logout-btn:hover {
  background-color: #ccc;
}
</style>
