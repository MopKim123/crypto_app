<template>
    <!-- Backdrop always rendered -->
    <div class="modal-backdrop" :class="{ 'show': visible }" @click.self="close">
        <transition name="slide">
        <div class="modal" v-if="visible">
            <h2>Delete Portfolio</h2>
            <h4>Are you sure you want to delete this portfolio? <u>{{ selectedPortfolio.portfolioName }}</u></h4>
            <span>Note: The holdings inside this portfolio will also be deleted</span>
            
            <div class="buttons">
            <button @click="deleteSelectedPortfolio(selectedPortfolio)" class="delete">Delete</button>
            <button @click="close">Cancel</button>
            </div>
        </div>
        </transition>
    </div>
</template>


<script lang="ts" setup>
import { defineProps, defineEmits } from 'vue'  
import type { PortfolioResponse } from '../types/crypto';
import { deletePortfolio } from '../services/crypto';

defineProps<{ 
    visible: boolean 
    selectedPortfolio: PortfolioResponse 
}>()

const emit = defineEmits<{
    (e: 'update', refreshPage: void): void
    (e: 'close'): void
}>()


async function deleteSelectedPortfolio(portfolio: PortfolioResponse) {  
    console.log(portfolio) 

    try {
        await deletePortfolio(portfolio) 
        emit('update')  
        emit('close')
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

input{
    margin-bottom: 1rem;
    padding: 1vh;
    border-radius: 5px;
    border: 1px solid white;
} 
h4, span{
    text-align: left;
}
span{
    font-size: 1vw;
    display: block;
    text-align: left;
}

.buttons{ 
    display: flex;
    justify-content: space-around;
    margin-top: 3vh;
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

.delete{ 
    color: red;
    border: 1px solid red;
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
