<template>
  <div class="login-container">
    <div class="login-box">
      <h1>📘 Instabook</h1>
      <p class="subtitle">موقع التواصل الاجتماعي</p>
      
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <input 
            v-model="email" 
            type="email" 
            placeholder="البريد الإلكتروني"
            required
          >
        </div>
        <div class="form-group">
          <input 
            v-model="password" 
            type="password" 
            placeholder="كلمة المرور"
            required
          >
        </div>
        <button type="submit" class="login-btn">تسجيل الدخول</button>
      </form>

      <div class="divider">أو</div>

      <button @click="showRegister = true" class="register-btn">
        إنشاء حساب جديد
      </button>

      <div class="error-message" v-if="error">{{ error }}</div>

      <div class="demo-users">
        <p>حسابات تجريبية:</p>
        <ul>
          <li>البريد: ahmed@example.com</li>
          <li>البريد: fatima@example.com</li>
          <li>البريد: mahmoud@example.com</li>
          <li>كلمة المرور: أي كلمة (تجريبية)</li>
        </ul>
      </div>
    </div>

    <!-- نموذج التسجيل -->
    <div class="modal" v-if="showRegister" @click="closeModal">
      <div class="modal-content" @click.stop>
        <button @click="showRegister = false" class="close-btn">✕</button>
        <h2>إنشاء حساب جديد</h2>
        
        <form @submit.prevent="handleRegister">
          <div class="form-group">
            <input 
              v-model="registerName" 
              type="text" 
              placeholder="الاسم الكامل"
              required
            >
          </div>
          <div class="form-group">
            <input 
              v-model="registerEmail" 
              type="email" 
              placeholder="البريد الإلكتروني"
              required
            >
          </div>
          <div class="form-group">
            <input 
              v-model="registerPassword" 
              type="password" 
              placeholder="كلمة المرور"
              required
            >
          </div>
          <button type="submit" class="submit-btn">إنشاء الحساب</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../stores/userStore'

export default {
  name: 'Login',
  setup() {
    const email = ref('ahmed@example.com')
    const password = ref('password')
    const error = ref('')
    const showRegister = ref(false)
    
    const registerName = ref('')
    const registerEmail = ref('')
    const registerPassword = ref('')

    const userStore = useUserStore()
    const router = useRouter()

    const handleLogin = () => {
      if (userStore.login(email.value, password.value)) {
        router.push('/')
      } else {
        error.value = 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
      }
    }

    const handleRegister = () => {
      if (registerName.value && registerEmail.value && registerPassword.value) {
        userStore.register(registerName.value, registerEmail.value, registerPassword.value)
        email.value = registerEmail.value
        password.value = registerPassword.value
        showRegister.value = false
        handleLogin()
      }
    }

    const closeModal = () => {
      showRegister.value = false
    }

    return {
      email,
      password,
      error,
      showRegister,
      registerName,
      registerEmail,
      registerPassword,
      handleLogin,
      handleRegister,
      closeModal
    }
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  background: white;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
  width: 100%;
  max-width: 450px;
}

h1 {
  color: #667eea;
  text-align: center;
  margin-bottom: 10px;
  font-size: 40px;
}

.subtitle {
  text-align: center;
  color: #999;
  margin-bottom: 30px;
  font-size: 14px;
}

.form-group {
  margin-bottom: 15px;
}

.form-group input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s;
}

.form-group input:focus {
  outline: none;
  border-color: #667eea;
}

.login-btn {
  width: 100%;
  padding: 12px;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-btn:hover {
  background-color: #5568d3;
}

.divider {
  text-align: center;
  color: #999;
  margin: 20px 0;
}

.register-btn {
  width: 100%;
  padding: 12px;
  background-color: #f0f2f5;
  color: #667eea;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.3s;
}

.register-btn:hover {
  background-color: #e4e6eb;
}

.error-message {
  color: #f02849;
  text-align: center;
  margin-top: 15px;
  font-size: 14px;
}

.demo-users {
  background-color: #f0f2f5;
  padding: 15px;
  border-radius: 6px;
  margin-top: 20px;
  font-size: 13px;
}

.demo-users p {
  margin-bottom: 10px;
  font-weight: bold;
  color: #333;
}

.demo-users ul {
  list-style: none;
  color: #666;
  line-height: 1.8;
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
  color: #999;
}

.modal-content h2 {
  margin-bottom: 20px;
  color: #333;
}

.submit-btn {
  width: 100%;
  padding: 12px;
  background-color: #667eea;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
}

.submit-btn:hover {
  background-color: #5568d3;
}
</style>
