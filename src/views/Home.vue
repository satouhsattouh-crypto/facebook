<template>
  <div class="home-container">
    <div class="home-content">
      <!-- قسم إنشاء منشور جديد -->
      <div class="create-post-section">
        <div class="post-input">
          <img :src="`data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg'><circle cx='12' cy='12' r='10' fill='%23ddd'/></svg>`" alt="Avatar" class="avatar">
          <input 
            v-model="newPostContent"
            type="text" 
            placeholder="ما الذي تفكر به؟"
            @focus="showPostForm = true"
            @blur="handlePostBlur"
          >
        </div>
        <div class="post-actions" v-if="showPostForm">
          <button @click="createPost" class="post-btn">نشر</button>
          <button @click="cancelPost" class="cancel-btn">إلغاء</button>
        </div>
      </div>

      <!-- قائمة المنشورات -->
      <div class="posts-feed">
        <div class="post" v-for="post in posts" :key="post.id">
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
            <button class="action-btn">📤 مشاركة</button>
          </div>

          <!-- التعليقات -->
          <div class="comments-section">
            <div class="comment" v-for="comment in post.comments" :key="comment.id">
              <strong>{{ comment.userName }}:</strong> {{ comment.content }}
            </div>
          </div>

          <!-- إضافة تعليق -->
          <div class="comment-input" v-if="selectedPostForComment?.id === post.id">
            <input 
              v-model="newCommentContent"
              type="text" 
              placeholder="اكتب تعليقاً..."
              @keyup.enter="addComment(post.id)"
            >
            <button @click="addComment(post.id)" class="comment-btn">إرسال</button>
          </div>
        </div>
      </div>
    </div>

    <!-- الشريط الجانبي -->
    <div class="sidebar">
      <div class="card">
        <h3>مقترحات الأصدقاء</h3>
        <div class="friend-suggestion" v-for="user in suggestedFriends" :key="user.id">
          <span class="avatar-emoji">{{ user.avatar }}</span>
          <div>
            <p>{{ user.name }}</p>
            <small>{{ user.bio }}</small>
          </div>
          <button @click="addFriend(user.id)" class="add-btn">إضافة</button>
        </div>
      </div>

      <div class="card">
        <h3>إحصائيات</h3>
        <p>🔗 أصدقاء: {{ currentUser.friends.length }}</p>
        <p>📝 المنشورات: {{ userPostsCount }}</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/userStore'
import { usePostsStore } from '../stores/postsStore'

export default {
  name: 'Home',
  setup() {
    const userStore = useUserStore()
    const postsStore = usePostsStore()

    const newPostContent = ref('')
    const showPostForm = ref(false)
    const newCommentContent = ref('')
    const selectedPostForComment = ref(null)

    const currentUser = computed(() => userStore.currentUser)
    const posts = computed(() => postsStore.posts)
    const userPostsCount = computed(() => 
      postsStore.posts.filter(p => p.userId === currentUser.value.id).length
    )
    
    const suggestedFriends = computed(() => {
      return userStore.users.value.filter(u => 
        u.id !== currentUser.value.id && 
        !currentUser.value.friends.includes(u.id)
      )
    })

    const createPost = () => {
      if (newPostContent.value.trim()) {
        postsStore.addPost(
          currentUser.value.id,
          currentUser.value.name,
          currentUser.value.avatar,
          newPostContent.value
        )
        newPostContent.value = ''
        showPostForm.value = false
      }
    }

    const cancelPost = () => {
      newPostContent.value = ''
      showPostForm.value = false
    }

    const handlePostBlur = () => {
      if (!newPostContent.value.trim()) {
        showPostForm.value = false
      }
    }

    const deletePost = (postId) => {
      postsStore.deletePost(postId)
    }

    const toggleLike = (postId) => {
      if (posts.value.find(p => p.id === postId).likes.includes(currentUser.value.id)) {
        postsStore.unlikePost(postId, currentUser.value.id)
      } else {
        postsStore.likePost(postId, currentUser.value.id)
      }
    }

    const addComment = (postId) => {
      if (newCommentContent.value.trim()) {
        postsStore.addComment(
          postId,
          currentUser.value.id,
          currentUser.value.name,
          newCommentContent.value
        )
        newCommentContent.value = ''
        selectedPostForComment.value = null
      }
    }

    const addFriend = (friendId) => {
      userStore.addFriend(friendId)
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
      currentUser,
      posts,
      newPostContent,
      showPostForm,
      newCommentContent,
      selectedPostForComment,
      userPostsCount,
      suggestedFriends,
      createPost,
      cancelPost,
      handlePostBlur,
      deletePost,
      toggleLike,
      addComment,
      addFriend,
      formatTime
    }
  }
}
</script>

<style scoped>
.home-container {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.home-content {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.create-post-section {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

.post-input {
  display: flex;
  gap: 12px;
  align-items: center;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #ddd;
}

.avatar-emoji {
  font-size: 30px;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.post-input input {
  flex: 1;
  padding: 10px 15px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
}

.post-input input:focus {
  border-color: #1877f2;
}

.post-actions {
  display: flex;
  gap: 10px;
  padding-top: 10px;
  justify-content: flex-end;
}

.post-btn {
  padding: 8px 20px;
  background-color: #1877f2;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.post-btn:hover {
  background-color: #0a66c2;
}

.cancel-btn {
  padding: 8px 20px;
  background-color: #e4e6eb;
  color: #333;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: bold;
}

.posts-feed {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.post {
  background: white;
  padding: 15px;
  border-radius: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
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
  line-height: 1.5;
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
  border-bottom: 1px solid #e4e6eb;
}

.action-btn {
  flex: 1;
  padding: 8px;
  background: none;
  border: none;
  color: #65676b;
  cursor: pointer;
  font-weight: 500;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.action-btn:hover {
  background-color: #f0f2f5;
}

.action-btn.active {
  color: #1877f2;
}

.comments-section {
  padding: 10px 0;
  background-color: #f0f2f5;
  margin: 10px 0;
  border-radius: 6px;
  padding: 10px;
}

.comment {
  padding: 8px;
  font-size: 13px;
  color: #333;
  line-height: 1.4;
}

.comment-input {
  display: flex;
  gap: 10px;
  padding-top: 10px;
}

.comment-input input {
  flex: 1;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 13px;
  outline: none;
}

.comment-btn {
  padding: 8px 15px;
  background-color: #1877f2;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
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

.friend-suggestion {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #e4e6eb;
}

.friend-suggestion:last-child {
  border-bottom: none;
}

.friend-suggestion p {
  margin: 0;
  font-size: 13px;
  color: #333;
}

.friend-suggestion small {
  display: block;
  color: #999;
  font-size: 12px;
}

.add-btn {
  padding: 6px 12px;
  background-color: #1877f2;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 12px;
  margin-left: auto;
}

.card p {
  margin: 8px 0;
  font-size: 13px;
  color: #666;
}

@media (max-width: 768px) {
  .home-container {
    grid-template-columns: 1fr;
  }
  
  .sidebar {
    order: -1;
  }
}
</style>
