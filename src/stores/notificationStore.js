import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useNotificationStore = defineStore('notification', () => {
  const notifications = ref([
    { id: 1, type: 'like', message: 'أعجب أحمد بمنشورك', read: false },
    { id: 2, type: 'comment', message: 'فاطمة علقت على منشورك', read: false },
    { id: 3, type: 'friend', message: 'محمود أضافك كصديق', read: true }
  ])

  const nextId = ref(4)

  const addNotification = (type, message) => {
    notifications.value.unshift({
      id: nextId.value++,
      type,
      message,
      read: false
    })
  }

  const markAsRead = (id) => {
    const notification = notifications.value.find(n => n.id === id)
    if (notification) {
      notification.read = true
    }
  }

  const deleteNotification = (id) => {
    notifications.value = notifications.value.filter(n => n.id !== id)
  }

  const markAllAsRead = () => {
    notifications.value.forEach(n => n.read = true)
  }

  return {
    notifications,
    addNotification,
    markAsRead,
    deleteNotification,
    markAllAsRead
  }
})
