<template>
  <div class="friends-container">
    <div class="friends-content">
      <h1>👥 أصدقائي</h1>
      
      <div class="search-bar">
        <input 
          v-model="searchQuery"
          type="text"
          placeholder="ابحث عن صديق..."
        >
      </div>

      <div class="friends-section">
        <h2>الأصدقاء الحاليون ({{ myFriends.length }})</h2>
        <div class="friends-grid">
          <div class="friend-card" v-for="friendId in myFriends" :key="friendId" v-if="showFriend(friendId)">
            <div class="friend-avatar">{{ getUserById(friendId).avatar }}</div>
            <h3>{{ getUserById(friendId).name }}</h3>
            <p>{{ getUserById(friendId).bio }}</p>
            <router-link :to="`/profile/${friendId}`" class="view-profile-btn">الملف الشخصي</router-link>
            <button @click="removeFriend(friendId)" class="remove-btn">إزالة</button>
          </div>
        </div>
      </div>

      <div class="friends-section">
        <h2>إضافة أصدقاء جدد ({{ suggestedFriends.length }})</h2>
        <div class="friends-grid">
          <div class="friend-card" v-for="user in suggestedFriends" :key="user.id" v-if="showSuggested(user)">
            <div class="friend-avatar">{{ user.avatar }}</div>
            <h3>{{ user.name }}</h3>
            <p>{{ user.bio }}</p>
            <router-link :to="`/profile/${user.id}`" class="view-profile-btn">الملف الشخصي</router-link>
            <button @click="addFriend(user.id)" class="add-btn">إضافة</button>
          </div>
        </div>
      </div>
    </div>

    <div class="sidebar">
      <div class="card">
        <h3>📊 الإحصائيات</h3>
        <p>👥 إجمالي الأصدقاء: {{ myFriends.length }}</p>
        <p>🔗 مقترحات جديدة: {{ suggestedFriends.length }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/userStore'

export default {
  name: 'Friends',
  setup() {
    const userStore = useUserStore()
    const searchQuery = ref('')

    const currentUser = computed(() => userStore.currentUser)
    
    const myFriends = computed(() => currentUser.value.friends)
    
    const suggestedFriends = computed(() => {
      return userStore.users.value.filter(u => 
        u.id !== currentUser.value.id && 
        !currentUser.value.friends.includes(u.id)
      )
    })

    const getUserById = (id) => userStore.getUserById(id)

    const showFriend = (friendId) => {
      const friend = getUserById(friendId)
      if (!friend) return false
      return friend.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    }

    const showSuggested = (user) => {
      return user.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    }

    const addFriend = (friendId) => {
      userStore.addFriend(friendId)
    }

    const removeFriend = (friendId) => {
      userStore.removeFriend(friendId)
    }

    return {
      currentUser,
      myFriends,
      suggestedFriends,
      searchQuery,
      getUserById,
      showFriend,
      showSuggested,
      addFriend,
      removeFriend
    }
  }
}
</script>

<style scoped>
.friends-container {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.friends-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.friends-content h1 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 28px;
}

.search-bar {
  margin-bottom: 20px;
}

.search-bar input {
  width: 100%;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
}

.search-bar input:focus {
  border-color: #1877f2;
}

.friends-section {
  margin-bottom: 40px;
}

.friends-section h2 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 18px;
  border-bottom: 2px solid #f0f2f5;
  padding-bottom: 10px;
}

.friends-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
}

.friend-card {
  background: #f0f2f5;
  padding: 20px;
  border-radius: 8px;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
}

.friend-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.friend-avatar {
  font-size: 60px;
  margin-bottom: 15px;
}

.friend-card h3 {
  margin: 0 0 8px 0;
  color: #333;
  font-size: 15px;
}

.friend-card p {
  margin: 0 0 15px 0;
  color: #666;
  font-size: 12px;
  line-height: 1.4;
}

.view-profile-btn,
.add-btn,
.remove-btn {
  display: block;
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 8px;
  text-decoration: none;
  text-align: center;
  transition: background-color 0.3s;
}

.view-profile-btn {
  background-color: #e4e6eb;
  color: #333;
}

.view-profile-btn:hover {
  background-color: #d0d2d7;
}

.add-btn {
  background-color: #1877f2;
  color: white;
}

.add-btn:hover {
  background-color: #0a66c2;
}

.remove-btn {
  background-color: #f02849;
  color: white;
  font-size: 12px;
}

.remove-btn:hover {
  background-color: #d41e3a;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.card {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  height: fit-content;
}

.card h3 {
  margin: 0 0 15px 0;
  font-size: 15px;
  color: #333;
}

.card p {
  margin: 10px 0;
  font-size: 13px;
  color: #666;
}

@media (max-width: 768px) {
  .friends-container {
    grid-template-columns: 1fr;
  }
  
  .friends-grid {
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  }
}
</style>
