import { defineStore } from 'pinia'
import { ref } from 'vue'

export const usePostsStore = defineStore('posts', () => {
  const posts = ref([
    {
      id: 1,
      userId: 1,
      userName: 'أحمد محمد',
      userAvatar: '👨',
      content: 'يوم جميل جداً! 😊',
      timestamp: new Date(),
      likes: [2, 3],
      comments: [
        { id: 1, userId: 2, userName: 'فاطمة علي', content: 'بالفعل!' }
      ]
    },
    {
      id: 2,
      userId: 2,
      userName: 'فاطمة علي',
      userAvatar: '👩',
      content: 'انتهيت من مشروع جديد! 🎨',
      timestamp: new Date(Date.now() - 3600000),
      likes: [1, 3],
      comments: []
    }
  ])

  const nextPostId = ref(3)
  const nextCommentId = ref(2)

  const addPost = (userId, userName, userAvatar, content) => {
    posts.value.unshift({
      id: nextPostId.value++,
      userId,
      userName,
      userAvatar,
      content,
      timestamp: new Date(),
      likes: [],
      comments: []
    })
  }

  const deletePost = (postId) => {
    const index = posts.value.findIndex(p => p.id === postId)
    if (index !== -1) {
      posts.value.splice(index, 1)
    }
  }

  const likePost = (postId, userId) => {
    const post = posts.value.find(p => p.id === postId)
    if (post && !post.likes.includes(userId)) {
      post.likes.push(userId)
    }
  }

  const unlikePost = (postId, userId) => {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      post.likes = post.likes.filter(id => id !== userId)
    }
  }

  const addComment = (postId, userId, userName, content) => {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      post.comments.push({
        id: nextCommentId.value++,
        userId,
        userName,
        content
      })
    }
  }

  const deleteComment = (postId, commentId) => {
    const post = posts.value.find(p => p.id === postId)
    if (post) {
      post.comments = post.comments.filter(c => c.id !== commentId)
    }
  }

  const getUserPosts = (userId) => {
    return posts.value.filter(p => p.userId === userId)
  }

  const getFeed = (userFriends) => {
    return posts.value.filter(p => userFriends.includes(p.userId) || p.userId === userFriends)
  }

  return {
    posts,
    addPost,
    deletePost,
    likePost,
    unlikePost,
    addComment,
    deleteComment,
    getUserPosts,
    getFeed
  }
})
