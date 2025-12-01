<template>
  <div class="container">
    <h2 class="app-title">CryptoApp</h2>
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Symbol</th>
            <th>Price USD</th>
            <th>Market Cap USD</th>
            <th>Supply</th>
            <th>24hr %</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="asset in cryptoStore.assets" :key="asset.symbol" @click="addHolding(asset)">
            <td>{{ asset.rank }}</td>
            <td>{{ asset.name }}</td>
            <td>{{ asset.symbol }}</td>
            <td class="num-data">${{ (+asset.priceUsd || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</td>
            <td class="num-data">${{ (+asset.marketCapUsd || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</td>
            <td class="num-data">{{ (+asset.supply || 0).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 }) }}</td>
            <td class="num-data" :class="(+asset.changePercent24Hr >= 0 ? 'pos' : 'neg')">
              {{ (+asset.changePercent24Hr || 0).toFixed(2) }}%
            </td> 
          </tr>
        </tbody>
      </table>
    </div>


    <AddHolding 
        :selectedAsset="selectedAsset" 
        :portfolios="portfolios" 
        :visible="isLoginVisible"  
        @close="isLoginVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { useCryptoStore } from '../store/crypto.store';
import type { CryptoResponse, PortfolioResponse } from '../types/crypto';
import AddHolding from './AddHolding.vue';
import { getPortfolios } from '../services/crypto';

const cryptoStore = useCryptoStore();
const isLoginVisible = ref(false)
const selectedAsset = ref({} as CryptoResponse)
const portfolios = ref<PortfolioResponse[]>([])
let interval: number | undefined; 

onMounted(async () => {
  await cryptoStore.getAssets();

  interval = window.setInterval(() => {
      cryptoStore.getAssets(); 
  }, 5000); 
});
onBeforeUnmount(() => {
    clearInterval(interval);
});

async function addHolding(asset: CryptoResponse){ 
  if(localStorage.getItem("crypto_username")){
    portfolios.value =  await getPortfolios()
    isLoginVisible.value = true
    selectedAsset.value = asset 
  }
}
 
</script>

<style scoped>
*{
  color: white;
}
.container { 
    width: 100vw;
    height: calc(100vh - 8vh);
    border-bottom: 1px solid gray; 
    overflow-y: auto; 
    padding: 1rem;         
    box-sizing: border-box;  
    display: block;
}

.app-title {
    margin-bottom: 1rem;
    text-align: center;
    font-size: 2rem;
}


.table-wrapper {
    display: flex;
    justify-content: center; 
}

table {
    border-collapse: collapse; 
    width: 100%;
    /* max-width: 1200px;  */
}

th, td {
    border: 1px solid #ccc;
    padding: 0.5rem 1rem;
    text-align: left;
}
th{
  background-color: #ccc;
  color: #242424;
  border: 1px solid #242424; 
  text-align: center;
}
tr:hover{
  background-color: #444444;
}

.num-data{
  text-align: right;
  font-size: bold;
}
.pos {
    color: #25c76f; 
}
.neg {
    color: #ff3b3b;
}

</style>
