import { defineStore } from 'pinia' 
import { login } from '../services/auth'
import type { LoginRequest, LoginResponse } from '../types/auth'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        username: '', 
    }),

    actions: {
        clear() {
            this.username = ''
        },  
        setUser(user: LoginResponse) {
            this.username = user.username
            localStorage.setItem("crypto_username", user.username)
            localStorage.setItem("crypto_token", user.token)
            localStorage.setItem("crypto_user_id", user.id.toString())
        }, 
        async login(user: LoginRequest) { 
            try { 
                const data = await login(user);    
                this.setUser(data)                      
            } catch (err) {
                // toast.error(`User not found! ${err}`) 
            }
        },  
    }
})
