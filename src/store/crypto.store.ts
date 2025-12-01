import { defineStore } from 'pinia'
import type { CryptoResponse } from '../types/crypto'
import { getAssets } from '../services/crypto'

export const useCryptoStore = defineStore('crypto', {
    state: () => ({
        assets: [] as CryptoResponse[], 
    }),

    actions: {
        clear() {
            this.assets = [] 
        },  
        setAssets(list: CryptoResponse[]) {
            this.assets = list
        }, 
        async getAssets() { 
            try { 
                const data = await getAssets();    
                this.setAssets(data)                      
            } catch (err) {
                // toast.error(`User not found! ${err}`) 
            }
        },  
    }
})
