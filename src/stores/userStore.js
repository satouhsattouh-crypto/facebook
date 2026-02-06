import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useUserStore = defineStore('user', () => {
  const users = ref([
    { id: 1, name: 'أحمد محمد', email: 'ahmed@example.com', avatar: '👨', bio: 'مهندس برمجيات', friends: [2, 3] },
    { id: 2, name: 'فاطمة علي', email: 'fatima@example.com', avatar: '👩', bio: 'مصممة جرافيك', friends: [1, 3] },
    { id: 3, name: 'محمود السيد', email: 'mahmoud@example.com', avatar: '👨', bio: 'مدير منتجات', friends: [1, 2] }
  ])
  
  const currentUser = ref(null)

  const getUserById = (id) => {
    return users.value.find(u => u.id === id)
  }

  const login = (email, password) => {
    const user = users.value.find(u => u.email === email)
    if (user) {
      currentUser.value = { ...user }
      return true
    }
    return false
  }

  const register = (name, email, password) => {
    const newUser = {
      id: Math.max(...users.value.map(u => u.id)) + 1,
      name,
      email,
      avatar: '👤',
      bio: '',
      friends: []
    }
    users.value.push(newUser)
    return true
  }

  const logout = () => {
    currentUser.value = null
  }

  const updateProfile = (updates) => {
    if (currentUser.value) {
      currentUser.value = { ...currentUser.value, ...updates }
      const userIndex = users.value.findIndex(u => u.id === currentUser.value.id)
      if (userIndex !== -1) {
        users.value[userIndex] = currentUser.value
      }
    }
  }

  const addFriend = (friendId) => {
    if (currentUser.value && !currentUser.value.friends.includes(friendId)) {
      currentUser.value.friends.push(friendId)
      const userIndex = users.value.findIndex(u => u.id === currentUser.value.id)
      if (userIndex !== -1) {
        users.value[userIndex] = currentUser.value
      }
    }
  }

  const removeFriend = (friendId) => {
    if (currentUser.value) {
      currentUser.value.friends = currentUser.value.friends.filter(f => f !== friendId)
      const userIndex = users.value.findIndex(u => u.id === currentUser.value.id)
      if (userIndex !== -1) {
        users.value[userIndex] = currentUser.value
      }
    }
  }

  return {
    users,
    currentUser,
    getUserById,
    login,
    register,
    logout,
    updateProfile,
    addFriend,
    removeFriend
  }
})
