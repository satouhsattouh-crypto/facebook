<template>
  <div class="chat-container">
    <div class="chat-sidebar">
      <h2>💬 الرسائل</h2>
      <div class="search-conversations">
        <input 
          v-model="searchQuery"
          type="text"
          placeholder="ابحث عن محادثة..."
        >
      </div>
      
      <div class="conversations-list">
        <div 
          v-for="conv in filteredConversations" 
          :key="conv.id"
          @click="selectedConversation = conv"
          :class="{ active: selectedConversation?.id === conv.id }"
          class="conversation-item"
        >
          <span class="avatar">{{ conv.userAvatar }}</span>
          <div class="conv-info">
            <h3>{{ conv.userName }}</h3>
            <p>{{ conv.lastMessage }}</p>
          </div>
        </div>
      </div>
    </div>

    <div class="chat-main">
      <div v-if="selectedConversation" class="chat-window">
        <div class="chat-header">
          <h2>👤 {{ selectedConversation.userName }}</h2>
          <button class="info-btn">ℹ️</button>
        </div>

        <div class="messages">
          <div 
            v-for="message in selectedConversation.messages" 
            :key="message.id"
            :class="{ 'own': message.sender === currentUser.id }"
            class="message"
          >
            <div class="message-content">{{ message.content }}</div>
            <small class="message-time">{{ formatTime(message.timestamp) }}</small>
          </div>
        </div>

        <div class="message-input">
          <input 
            v-model="messageContent"
            type="text"
            placeholder="اكتب رسالة..."
            @keyup.enter="sendMessage"
          >
          <button @click="sendMessage" class="send-btn">📤 إرسال</button>
        </div>
      </div>

      <div v-else class="no-selected">
        <p>اختر محادثة لبدء التواصل</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue'
import { useUserStore } from '../stores/userStore'
import { useChatStore } from '../stores/chatStore'

export default {
  name: 'Chat',
  setup() {
    const userStore = useUserStore()
    const chatStore = useChatStore()

    const searchQuery = ref('')
    const messageContent = ref('')
    const selectedConversation = ref(null)

    const currentUser = computed(() => userStore.currentUser)
    
    const conversations = computed(() => chatStore.conversations)
    
    const filteredConversations = computed(() => {
      return conversations.value.filter(c => 
        c.userName.toLowerCase().includes(searchQuery.value.toLowerCase())
      )
    })

    const sendMessage = () => {
      if (messageContent.value.trim() && selectedConversation.value) {
        chatStore.sendMessage(
          selectedConversation.value.userId,
          currentUser.value.id,
          messageContent.value
        )
        messageContent.value = ''
        // تحديث الرسائل المعروضة
        const updatedConv = chatStore.getConversation(selectedConversation.value.userId)
        selectedConversation.value = updatedConv
      }
    }

    const formatTime = (date) => {
      const hours = date.getHours().toString().padStart(2, '0')
      const minutes = date.getMinutes().toString().padStart(2, '0')
      return `${hours}:${minutes}`
    }

    return {
      currentUser,
      conversations,
      filteredConversations,
      selectedConversation,
      searchQuery,
      messageContent,
      sendMessage,
      formatTime
    }
  }
}
</script>

<style scoped>
.chat-container {
  display: grid;
  grid-template-columns: 300px 1fr;
  gap: 0;
  max-width: 1200px;
  margin: 0 auto;
  height: calc(100vh - 60px);
  background: white;
}

.chat-sidebar {
  background: white;
  border-right: 1px solid #e4e6eb;
  display: flex;
  flex-direction: column;
  overflow: auto;
}

.chat-sidebar h2 {
  padding: 15px;
  margin: 0;
  font-size: 24px;
  color: #333;
  border-bottom: 1px solid #e4e6eb;
}

.search-conversations {
  padding: 10px 15px;
}

.search-conversations input {
  width: 100%;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 13px;
  outline: none;
}

.search-conversations input:focus {
  border-color: #1877f2;
}

.conversations-list {
  flex: 1;
  overflow-y: auto;
}

.conversation-item {
  display: flex;
  gap: 12px;
  padding: 12px 15px;
  border-bottom: 1px solid #f0f2f5;
  cursor: pointer;
  transition: background-color 0.2s;
  align-items: center;
}

.conversation-item:hover {
  background-color: #f0f2f5;
}

.conversation-item.active {
  background-color: #e7f3ff;
  border-left: 3px solid #1877f2;
}

.avatar {
  font-size: 36px;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f0f2f5;
  border-radius: 50%;
  flex-shrink: 0;
}

.conv-info {
  min-width: 0;
  flex: 1;
}

.conv-info h3 {
  margin: 0;
  font-size: 14px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.conv-info p {
  margin: 5px 0 0 0;
  font-size: 12px;
  color: #999;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.chat-main {
  display: flex;
  flex-direction: column;
  background: white;
}

.no-selected {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100%;
  color: #999;
  font-size: 18px;
}

.chat-window {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  border-bottom: 1px solid #e4e6eb;
  background: #f0f2f5;
}

.chat-header h2 {
  margin: 0;
  font-size: 18px;
  color: #333;
}

.info-btn {
  background: none;
  border: none;
  font-size: 18px;
  cursor: pointer;
}

.messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.message {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
}

.message.own {
  align-items: flex-end;
}

.message-content {
  background: #e4e6eb;
  padding: 12px 15px;
  border-radius: 18px;
  max-width: 60%;
  word-wrap: break-word;
  color: #333;
  font-size: 14px;
}

.message.own .message-content {
  background: #1877f2;
  color: white;
}

.message-time {
  font-size: 12px;
  color: #999;
  padding: 0 10px;
}

.message-input {
  display: flex;
  gap: 10px;
  padding: 15px 20px;
  border-top: 1px solid #e4e6eb;
  background: white;
}

.message-input input {
  flex: 1;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 20px;
  font-size: 14px;
  outline: none;
}

.message-input input:focus {
  border-color: #1877f2;
}

.send-btn {
  padding: 12px 20px;
  background-color: #1877f2;
  color: white;
  border: none;
  border-radius: 20px;
  cursor: pointer;
  font-weight: bold;
  transition: background-color 0.3s;
}

.send-btn:hover {
  background-color: #0a66c2;
}

@media (max-width: 768px) {
  .chat-container {
    grid-template-columns: 1fr;
  }

  .chat-sidebar {
    display: none;
  }

  .message-content {
    max-width: 80%;
  }
}
</style>
