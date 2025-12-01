<template>
  <div class="container">
    <div class="app-name" @click="router.push('/')" style="cursor: pointer;">
      <img src="../../assets/cryptocurrency.png" class="icon" />
      <h2>CryptoApp</h2>
    </div>
    <div class="auth">

    <h3 v-show="!username" @click="isRegisterVisible = true">Register</h3>
    <h3 v-show="!username" @click="isLoginVisible = true">Login</h3>
    </div>
    <div class="app-username" v-show="username">
      <h3 @click="toggleMenu" class="username">{{ username }}</h3>

      <div class="dropdown" v-show="showMenu">
        <span @click="router.push('/')">Home</span>
        <span @click="goPortfolio">Portfolio</span>
        <span @click="logout">Log out</span>
      </div>
    </div>

        <Login 
            :visible="isLoginVisible" 
            @update="handleLogin"
            @close="isLoginVisible = false"
        />
        <Register 
            :visible="isRegisterVisible" 
            @update="handleRegister"
            @close="isRegisterVisible = false"
        />
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue'
import Login from '../auth/Login.vue' 
import { useAuthStore } from '../../store/auth.store';
import router from '../../router';
import Register from '../auth/Register.vue';

const isRegisterVisible = ref(false)
const isLoginVisible = ref(false)
const username = ref<string | null>(null);
const showMenu = ref(false);
const authStore = useAuthStore()


onMounted(async () => {
  username.value = localStorage.getItem("crypto_username")
});

function toggleMenu() {
  showMenu.value = !showMenu.value;
}

function goPortfolio() {
  showMenu.value = false
  router.push("/portfolio")
}

function logout() {
  localStorage.removeItem("crypto_username")
  localStorage.removeItem("crypto_token")
  localStorage.removeItem("crypto_user_id")
  authStore.clear()

  showMenu.value = false
  username.value = null
  router.push("/")
}

function handleLogin(){
  username.value = localStorage.getItem("crypto_username")
}
function handleRegister(){
  isLoginVisible.value = true
}
 
</script>

<style scoped>
.auth{
  display: flex;
  flex-direction: row;
}
.container { 
  width: 100vw;
  height: 8vh;  
  position: sticky;
  top: 0;
  border-bottom: 1px solid gray;
  background-color: #242424;
  display: flex; 
  justify-content: space-between;
  align-items: center;   
  z-index: 100; 
}

.app-name {
    display: flex;
    flex-direction: row; 
    align-items: center;
    gap: 0.5rem;  
    margin-left: 1vw;   
}

.icon {
    height: 2.8vw;
    width: 2.8vw;
}
h2 {
    color: white;
    margin: 0;                /* remove default margin */
    font-size: 1.5rem;
}

h3{
  margin-right: 1vw;
  cursor: pointer;
}

.app-username {
    position: relative;
    cursor: pointer;
} 

.dropdown {
    position: absolute;
    top: 100%;
    right: 0;
    background: #2c2c2c;
    border: 1px solid #444;
    border-radius: 6px;
    padding: 0.5rem 0;
    display: flex;
    flex-direction: column;
    min-width: 150px;
    z-index: 10;
}

.dropdown span {
    padding: 0.5rem 1rem;
    cursor: pointer;
}

.dropdown span:hover {
    background: #444;
}

</style>
