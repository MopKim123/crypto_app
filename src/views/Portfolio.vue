<template>
  <div class="dashboard-container">
    <NavBar></NavBar>
    <PortfolioView/> 
  </div>
</template>

<script setup lang="ts">
// import { ref } from 'vue'
import NavBar from '../components/shared/NavBar.vue'  
import PortfolioView from '../components/PortfolioView.vue';
</script>

<style scoped>
  .dashboard-container{ 
    height: 100vh;
    width: 100vw;
    background-color: #242424;
    overflow: hidden;
  }
</style>
