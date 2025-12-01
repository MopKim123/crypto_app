<template>
    <!-- Backdrop always rendered -->
    <div class="modal-backdrop" :class="{ 'show': visible }" @click.self="close">
        <transition name="slide">
        <div class="modal" v-if="visible">
            <h2>Add holding</h2> 
            <h3>{{ selectedAsset.name }} ({{ selectedAsset.symbol }})</h3>
            <h4>Price (USD): ${{ (+selectedAsset.priceUsd || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</h4>
            <h4>Amount: ${{ (+newHolding.amount || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</h4>
            <h4>Total (USD): ${{ (newHolding.amount * selectedAsset.priceUsd).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</h4>
            <select v-model="newHolding.portfolioId" required>
                <option value="" disabled>Select Portfolio</option>
                <option 
                    v-for="portforlio in portfolios" 
                    :key="portforlio.id" 
                    :value="portforlio.id">
                    {{ portforlio.portfolioName }} 
                </option>
            </select>
            <input v-model="newHolding.amount" placeholder="$0.00" required type="number"/> 
            <div class="buttons">
                <button @click="add(selectedAsset)">Add</button>
                <button @click="close">Cancel</button>
            </div>
        </div>
        </transition>
    </div>
</template>


<script lang="ts" setup>
import { defineProps, defineEmits, ref} from 'vue' 
import type { CryptoResponse, HoldingRequest, PortfolioResponse } from '../types/crypto';
import { addHoldings } from '../services/crypto';

defineProps<{ 
    selectedAsset: CryptoResponse 
    portfolios: PortfolioResponse[] 
    visible: boolean 
}>()

const emit = defineEmits<{ 
    (e: 'close'): void
}>()
 
const newHolding = ref({} as HoldingRequest) 

async function add(asset: CryptoResponse) {  
    newHolding.value.assetSymbol = asset.symbol  

    try { 
        if(newHolding.value.amount && newHolding.value.portfolioId){
            addHoldings(newHolding.value) 
            newHolding.value = {} as HoldingRequest
            emit('close')
        } else { console.log("not added") }
    } catch (error) { 
        alert(error)
        // toast.error("Something went wrong!")
    } 
}

function close() {
  emit('close')
}
  
</script>

<style scoped>

.modal{
    background-color: #242424; 
    border: 1px solid white;
    padding: 5vh;
    width: 20vw;
    border-radius: 2vh;
}

input, select{
    margin-bottom: 1rem;
    padding: 1vh;
    border-radius: 5px;
    border: 1px solid white;
} 
select{
    margin-top: 1vh;
}
h2{
    color: white;
}
h3, h4{
    text-align: left;
}
h4{
    margin: .5vh 1vw;
}

.buttons{ 
    display: flex;
    justify-content: space-around;
}

button{
    background-color: #242424; 
    color: rgb(255, 255, 255);
    border: 1px solid white;
}
button:hover{
    background-color: #444444; 
}
button:active{
    background-color: #242424; 
}

.modal-backdrop {
  position: fixed;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(124, 124, 124, 0.5);
  backdrop-filter: blur(5px);
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.modal-backdrop.show {
  opacity: 1;
  pointer-events: all;
}

/* Slide animation for modal */
.slide-enter-active, .slide-leave-active {
  transition: all 0.3s ease;
}
.slide-enter-from { opacity: 0; transform: translateY(-10%); }
.slide-enter-to { opacity: 1; transform: translateY(0); }
.slide-leave-from { opacity: 1; transform: translateY(0); }
.slide-leave-to { opacity: 0; transform: translateY(-10%); }
</style>
