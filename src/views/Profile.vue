<template>
  <div class="profile-container" v-if="user">
    <div class="profile-header">
      <div class="cover-photo"></div>
      <div class="profile-info">
        <div class="avatar-large">{{ user.avatar }}</div>
        <div class="user-details">
          <h1>{{ user.name }}</h1>
          <p class="bio">{{ user.bio }}</p>
          <p class="email">📧 {{ user.email }}</p>
          <button 
            v-if="user.id !== currentUser.id" 
            @click="toggleFriend"
            :class="{ 'remove': isFriend }"
            class="friend-btn"
          >
            {{ isFriend ? 'إزالة من الأصدقاء' : 'إضافة صديق' }}
          </button>
          <button 
            v-else
            @click="showEditProfile = true"
            class="edit-btn"
          >
            تعديل الملف الشخصي
          </button>
        </div>
      </div>
    </div>

    <!-- نموذج التعديل -->
    <div class="modal" v-if="showEditProfile" @click="closeModal">
      <div class="modal-content" @click.stop>
        <button @click="showEditProfile = false" class="close-btn">✕</button>
        <h2>تعديل الملف الشخصي</h2>
        
        <form @submit.prevent="saveProfile">
          <div class="form-group">
            <label>الاسم:</label>
            <input v-model="editedName" type="text" required>
          </div>
          <div class="form-group">
            <label>النبذة الشخصية:</label>
            <textarea v-model="editedBio" required></textarea>
          </div>
          <button type="submit" class="submit-btn">حفظ التعديلات</button>
        </form>
      </div>
    </div>

    <div class="profile-content">
      <div class="main-content">
        <div class="section">
          <h2>📊 الإحصائيات</h2>
          <div class="stats">
            <div class="stat">
              <p class="stat-number">{{ user.friends.length }}</p>
              <p class="stat-label">أصدقاء</p>
            </div>
            <div class="stat">
              <p class="stat-number">{{ userPosts.length }}</p>
              <p class="stat-label">منشورات</p>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>👥 الأصدقاء</h2>
          <div class="friends-grid">
            <div class="friend-card" v-for="friendId in user.friends" :key="friendId">
              <div class="friend-avatar">{{ getUserById(friendId).avatar }}</div>
              <p>{{ getUserById(friendId).name }}</p>
            </div>
          </div>
        </div>

        <div class="section">
          <h2>📝 المنشورات</h2>
          <div class="post" v-for="post in userPosts" :key="post.id">
            <div class="post-header">
              <div class="post-user">
                <span class="avatar-emoji">{{ post.userAvatar }}</span>
                <div class="user-info">
                  <h3>{{ post.userName }}</h3>
                  <small>{{ formatTime(post.timestamp) }}</small>
                </div>
              </div>
              <button v-if="post.userId === currentUser.id" @click="deletePost(post.id)" class="delete-btn">🗑️</button>
            </div>

            <p class="post-content">{{ post.content }}</p>

            <div class="post-stats">
              <span>👍 {{ post.likes.length }}</span>
              <span>💬 {{ post.comments.length }}</span>
            </div>

            <div class="post-actions-bar">
              <button 
                @click="toggleLike(post.id)" 
                :class="{ active: post.likes.includes(currentUser.id) }"
                class="action-btn"
              >
                👍 {{ post.likes.includes(currentUser.id) ? 'أعجبك' : 'أعجبني' }}
              </button>
              <button @click="selectedPostForComment = post" class="action-btn">💬 تعليق</button>
            </div>

            <div class="comments-section">
              <div class="comment" v-for="comment in post.comments" :key="comment.id">
                <strong>{{ comment.userName }}:</strong> {{ comment.content }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="sidebar">
        <div class="card">
          <h3>معلومات عامة</h3>
          <p><strong>📧 البريد الإلكتروني:</strong></p>
          <p style="font-size: 12px; color: #666;">{{ user.email }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useUserStore } from '../stores/userStore'
import { usePostsStore } from '../stores/postsStore'

export default {
  name: 'Profile',
  setup() {
    const route = useRoute()
    const userStore = useUserStore()
    const postsStore = usePostsStore()

    const showEditProfile = ref(false)
    const editedName = ref('')
    const editedBio = ref('')
    const selectedPostForComment = ref(null)

    const userId = parseInt(route.params.id)
    const currentUser = computed(() => userStore.currentUser)
    
    const user = computed(() => userStore.getUserById(userId))
    
    const isFriend = computed(() => 
      currentUser.value.friends.includes(userId)
    )

    const userPosts = computed(() => 
      postsStore.posts.filter(p => p.userId === userId)
    )

    const getUserById = (id) => userStore.getUserById(id)

    const toggleFriend = () => {
      if (isFriend.value) {
        userStore.removeFriend(userId)
      } else {
        userStore.addFriend(userId)
      }
    }

    const showEditForm = () => {
      if (user.value) {
        editedName.value = user.value.name
        editedBio.value = user.value.bio
        showEditProfile.value = true
      }
    }

    const saveProfile = () => {
      userStore.updateProfile({
        name: editedName.value,
        bio: editedBio.value
      })
      showEditProfile.value = false
    }

    const closeModal = () => {
      showEditProfile.value = false
    }

    const deletePost = (postId) => {
      postsStore.deletePost(postId)
    }

    const toggleLike = (postId) => {
      if (postsStore.posts.find(p => p.id === postId).likes.includes(currentUser.value.id)) {
        postsStore.unlikePost(postId, currentUser.value.id)
      } else {
        postsStore.likePost(postId, currentUser.value.id)
      }
    }

    const formatTime = (date) => {
      const now = new Date()
      const diff = now - date
      const minutes = Math.floor(diff / 60000)
      const hours = Math.floor(minutes / 60)
      const days = Math.floor(hours / 24)

      if (minutes < 60) return `منذ ${minutes} دقيقة`
      if (hours < 24) return `منذ ${hours} ساعة`
      return `منذ ${days} يوم`
    }

    return {
      user,
      currentUser,
      isFriend,
      userPosts,
      getUserById,
      toggleFriend,
      showEditProfile,
      editedName,
      editedBio,
      showEditForm,
      saveProfile,
      closeModal,
      deletePost,
      toggleLike,
      selectedPostForComment,
      formatTime
    }
  }
}
</script>

<style scoped>
.profile-container {
  background: #f0f2f5;
  min-height: 100vh;
}

.profile-header {
  background: white;
  position: relative;
  margin-bottom: 20px;
}

.cover-photo {
  width: 100%;
  height: 250px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.profile-info {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 20px;
  display: flex;
  gap: 30px;
  align-items: flex-start;
}

.avatar-large {
  font-size: 100px;
  width: 150px;
  height: 150px;
  background: white;
  border: 4px solid white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: -75px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.user-details {
  padding-top: 30px;
}

.user-details h1 {
  margin: 0 0 10px 0;
  font-size: 32px;
  color: #333;
}

.bio {
  color: #666;
  font-size: 16px;
  margin: 10px 0;
}

.email {
  color: #999;
  font-size: 14px;
  margin: 10px 0;
}

.friend-btn,
.edit-btn {
  margin-top: 15px;
  padding: 10px 20px;
  background-color: #1877f2;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s;
}

.friend-btn:hover,
.edit-btn:hover {
  background-color: #0a66c2;
}

.friend-btn.remove {
  background-color: #e4e6eb;
  color: #333;
}

.friend-btn.remove:hover {
  background-color: #ccc;
}

.profile-content {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px 20px;
}

.section {
  background: white;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.section h2 {
  margin: 0 0 20px 0;
  color: #333;
  font-size: 20px;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.stat {
  text-align: center;
}

.stat-number {
  font-size: 32px;
  font-weight: bold;
  color: #1877f2;
  margin: 0;
}

.stat-label {
  color: #666;
  font-size: 14px;
  margin: 5px 0 0 0;
}

.friends-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 15px;
}

.friend-card {
  background: #f0f2f5;
  padding: 15px;
  border-radius: 8px;
  text-align: center;
  cursor: pointer;
  transition: transform 0.2s;
}

.friend-card:hover {
  transform: translateY(-5px);
}

.friend-avatar {
  font-size: 40px;
  margin-bottom: 10px;
}

.friend-card p {
  margin: 0;
  font-size: 13px;
  color: #333;
  font-weight: 500;
}

.post {
  background: #f0f2f5;
  padding: 15px;
  border-radius: 8px;
  margin-bottom: 15px;
}

.post-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.post-user {
  display: flex;
  gap: 10px;
  align-items: center;
}

.avatar-emoji {
  font-size: 30px;
}

.user-info h3 {
  margin: 0;
  font-size: 15px;
  color: #333;
}

.user-info small {
  color: #999;
  font-size: 13px;
}

.delete-btn {
  background: none;
  border: none;
  cursor: pointer;
  font-size: 18px;
}

.post-content {
  color: #333;
  margin-bottom: 12px;
}

.post-stats {
  display: flex;
  gap: 20px;
  padding: 10px 0;
  border-bottom: 1px solid #e4e6eb;
  font-size: 13px;
  color: #65676b;
}

.post-actions-bar {
  display: flex;
  gap: 10px;
  padding: 8px 0;
}

.action-btn {
  flex: 1;
  padding: 8px;
  background: none;
  border: none;
  color: #65676b;
  cursor: pointer;
  font-weight: 500;
}

.action-btn.active {
  color: #1877f2;
}

.comments-section {
  padding: 10px 0;
  margin: 10px 0;
}

.comment {
  padding: 8px;
  font-size: 13px;
  color: #333;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.card {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.card h3 {
  margin: 0 0 15px 0;
  font-size: 15px;
  color: #333;
}

.card p {
  margin: 8px 0;
  font-size: 13px;
  color: #666;
}

.modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
  position: relative;
}

.close-btn {
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
}

.modal-content h2 {
  margin-bottom: 20px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  font-weight: bold;
  color: #333;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
}

.form-group textarea {
  resize: vertical;
  min-height: 100px;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #1877f2;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

@media (max-width: 768px) {
  .profile-content {
    grid-template-columns: 1fr;
  }
}
</style>
