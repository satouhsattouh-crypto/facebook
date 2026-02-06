import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useChatStore = defineStore('chat', () => {
  const conversations = ref([
    {
      id: 1,
      userId: 2,
      userName: 'فاطمة علي',
      userAvatar: '👩',
      lastMessage: 'كيف حالك؟',
      messages: [
        { id: 1, sender: 1, content: 'مرحباً', timestamp: new Date(Date.now() - 7200000) },
        { id: 2, sender: 2, content: 'مرحباً، كيف حالك؟', timestamp: new Date(Date.now() - 3600000) }
      ]
    },
    {
      id: 2,
      userId: 3,
      userName: 'محمود السيد',
      userAvatar: '👨',
      lastMessage: 'رائع! شكراً',
      messages: [
        { id: 3, sender: 1, content: 'كيف المشروع؟', timestamp: new Date(Date.now() - 1800000) },
        { id: 4, sender: 3, content: 'رائع! شكراً', timestamp: new Date(Date.now() - 900000) }
      ]
    }
  ])

  const nextConversationId = ref(3)
  const nextMessageId = ref(5)

  const getConversation = (userId) => {
    const conv = conversations.value.find(c => c.userId === userId)
    if (conv) return conv
    
    // إنشاء محادثة جديدة إذا لم تكن موجودة
    const newConversation = {
      id: nextConversationId.value++,
      userId,
      userName: `المستخدم ${userId}`,
      userAvatar: '👤',
      lastMessage: '',
      messages: []
    }
    conversations.value.push(newConversation)
    return newConversation
  }

  const sendMessage = (userId, currentUserId, content) => {
    const conversation = getConversation(userId)
    conversation.messages.push({
      id: nextMessageId.value++,
      sender: currentUserId,
      content,
      timestamp: new Date()
    })
    conversation.lastMessage = content
  }

  const deleteMessage = (userId, messageId) => {
    const conversation = conversations.value.find(c => c.userId === userId)
    if (conversation) {
      conversation.messages = conversation.messages.filter(m => m.id !== messageId)
    }
  }

  return {
    conversations,
    getConversation,
    sendMessage,
    deleteMessage
  }
})
