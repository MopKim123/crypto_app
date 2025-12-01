<template>
  <div class="container">
    <div class="portfolio-container">
      <h3>Portfolios</h3>
      <hr>
      <div class="portfolio" v-for="portfolio in portfolios" :key="portfolio.id" @click="fetchHoldings(portfolio)">
        <span v-if="editingId !== portfolio.id">
          {{ portfolio.portfolioName }}
        </span>
        <input 
          v-else
          type="text" 
          v-model="editName" 
          @keyup.enter="savePortfolio(portfolio)"
          @click.stop
        />
        <div class="portfolio-setting">
          <img src="../assets/more-2.png" @click.stop="toggleMenu(portfolio.id)" />

          <div class="dropdown" v-show="openMenuId === portfolio.id">
            <span @click="editPortfolio(portfolio)">Edit</span>
            <span @click="deletePortfolio(portfolio)">Delete</span>
          </div> 
        </div>
      </div> 
      <div class="new-portfolio" v-show="showNewPortfolioInput">
        <input type="text" v-model="newPortfolio.portfolioName" @keyup.enter="createPortfolio">
      </div> 
      <img src="../assets/plus.png" class="new-portfolio" @click="showNewPortfolioInput = !showNewPortfolioInput"/>

    </div>


    <div class="holding-container"> 
      <h2>{{ currentPortfolio }}</h2>
      <div class="totals" v-show="currentPortfolio">
        <div>
            <h3>Total Amount</h3>
            <p>-</p>
            <p>{{ totalAmount.toFixed(2) }}</p>
        </div>
        <div>
            <h3>Total Value</h3>
            <p>-</p>
            <p>$ {{ totalValue.toFixed(2) }}</p>
        </div>
    </div>
      <div class="grid">
        <div 
            class="holding-card" 
            v-for="holding in holdings" 
            :key="holding.id"
        >
            <div class="card-top">
              <h3>{{ holding.assetSymbol }}</h3>
              <div class="card-btns">
                <img src="../assets/pencil.png" @click="editHolding(holding)"/>
                <img src="../assets/bin.png" @click="deleteHolding(holding)"/>
              </div>  
            </div>
            <p><b>Price(USD):</b> ${{ getPrice(holding.assetSymbol).toFixed(2) }}</p>
            <p><b>Amount:</b> {{ holding.amount }}</p>
            <p><b>Total:</b> ${{ (holding.amount * getPrice(holding.assetSymbol)).toFixed(2) }}</p>
        </div>
      </div>
    </div>


    <DeletePortfolio 
        :visible="isDeletePortfolioVisible" 
        :selectedPortfolio="selectedPortfolio" 
        @update="refreshPage"
        @close="isDeletePortfolioVisible = false"
    />

    <DeleteHolding 
        :visible="isDeleteHoldingVisible" 
        :selectedHolding="selectedHolding" 
        @update="refreshPage"
        @close="isDeleteHoldingVisible = false"
    />

    <EditHolding 
        :visible="isEditHoldingVisible" 
        :selectedHolding="selectedHolding" 
        :selectedAsset="selectedAsset" 
        @update="refreshPage"
        @close="isEditHoldingVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import type { CryptoResponse, HoldingResponse, PortfolioRequest, PortfolioResponse } from '../types/crypto';
import { addPortfolio, getHoldings, getPortfolios, updatePortfolio } from '../services/crypto';
import { useCryptoStore } from '../store/crypto.store';
import DeletePortfolio from './DeletePortfolio.vue';
import DeleteHolding from './DeleteHolding.vue';
import EditHolding from './EditHolding.vue';

const cryptoStore = useCryptoStore(); 
const currentPortfolio = ref('')
const selectedPortfolio = ref({} as PortfolioResponse)
const selectedHolding = ref({} as HoldingResponse)
const selectedAsset = ref({} as CryptoResponse)
const newPortfolio = ref({} as PortfolioRequest)
const isDeletePortfolioVisible = ref(false)
const isDeleteHoldingVisible = ref(false)
const isEditHoldingVisible = ref(false)
const showNewPortfolioInput = ref(false) 
const portfolios = ref<PortfolioResponse[]>([])
const holdings = ref<HoldingResponse[]>([])

onMounted(async () => {
  portfolios.value =  await getPortfolios()
  await cryptoStore.getAssets()
}); 

async function fetchHoldings(portfolio: PortfolioResponse){
  holdings.value = await getHoldings(portfolio.id)
  selectedPortfolio.value = portfolio
  currentPortfolio.value = portfolio.portfolioName
}
function getPrice(symbol: string): number {
    const asset = cryptoStore.assets.find(a => a.symbol === symbol)
    return asset?.priceUsd ?? 0
} 
async function refreshPage() { 
  portfolios.value =  await getPortfolios() 
  if(selectedHolding.value?.id){
    holdings.value = holdings.value.filter(
        h => h.id !== selectedHolding.value.id
    )
    selectedHolding.value = {} as HoldingResponse
  }
  await fetchHoldings(selectedPortfolio.value)
} 

async function createPortfolio(){ 
  newPortfolio.value.userId = Number(localStorage.getItem("crypto_user_id"))
  await addPortfolio(newPortfolio.value)
  showNewPortfolioInput.value = false
  await refreshPage()
}

const editingId = ref<number | null>(null)
const editName = ref<string>("")
function editPortfolio(portfolio: PortfolioResponse) {
    openMenuId.value = null;
    editingId.value = portfolio.id
    editName.value = portfolio.portfolioName
}
async function savePortfolio(portfolio: PortfolioResponse) {
    newPortfolio.value.userId = Number(localStorage.getItem("crypto_user_id"))
    newPortfolio.value.portfolioName = editName.value
    await updatePortfolio(portfolio.id, newPortfolio.value)
    currentPortfolio.value = editName.value
    refreshPage() 
    editingId.value = null
}


const openMenuId = ref<number | null>(null)
function toggleMenu(id: number) {
    openMenuId.value = openMenuId.value === id ? null : id
}

function deletePortfolio(portfolio: PortfolioResponse) {
    openMenuId.value = null;
    isDeletePortfolioVisible.value = true
    selectedPortfolio.value = portfolio 
}

function deleteHolding(holding: HoldingResponse) { 
    isDeleteHoldingVisible.value = true 
    selectedHolding.value = holding
}

function editHolding(holding: HoldingResponse) { 
    selectedAsset.value = cryptoStore.assets.find(a => a.symbol === holding.assetSymbol) || {} as CryptoResponse;
    isEditHoldingVisible.value = true
    selectedHolding.value = holding
}



const totalAmount = computed(() => {
    return holdings.value.reduce((sum, h) => sum + h.amount, 0)
})
const totalValue = computed(() => {
    return holdings.value.reduce((sum, h) => {
        return sum + h.amount * getPrice(h.assetSymbol)
    }, 0)
})

</script>

<style scoped>
*{
  color: white;
}
.container { 
  width: 100vw;
  height: calc(100vh - 8vh);
  border-bottom: 1px solid gray; 
  display: flex;
  flex-direction: row;
  box-sizing: border-box;  
  overflow: hidden;
}
.portfolio-container{ 
  height: 100%;
  width: 20%;
  border-right: 1px solid gray;
  padding: 1vh 1vw;

  overflow-y: auto; 
  box-sizing: border-box;
}
.portfolio-container hr {
  border: none;
  border-top: 1px solid gray;
  margin: 1vh 0;
}
.portfolio-container .portfolio {   
  z-index: 10;
  padding: 2vh 0;
  text-align: left;
  padding-left: 2vw;
  cursor: pointer;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}
.portfolio-container .portfolio:hover {  
  background-color: rgb(77, 77, 77);
}
.portfolio-setting{ 
  position: relative;
  display: flex;
  align-items: center; 
}
.portfolio-setting img{ 
  height: 1.2vw;
  margin-right: 1vw;
}
.new-portfolio{
  height: 2vw;
  margin: 1vw;
  cursor: pointer;
}
h3{
  margin: 1vh 0;
  text-align: left;
  color: #30e0ff;
}

.holding-container{ 
  height: 100%;
  width: 80%;
  padding: 1vh 1vw;
}
.holding-container h2{
  color: #30e0ff;
}

.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(15vw, 1fr));
    gap: 1rem;
    padding: 2vh 2vw;
    text-align: left;
}

.holding-card {
    border: 1px solid #ccc;
    padding: 1vh 1vw;
    border-radius: 0.5rem; 
    min-width: 15vw;
}  
.card-top{
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}
.card-btns{
  display: flex;
  align-items: center;
}
.card-btns img{
  margin: 0 .5vw; 
  height: 1.3vw;
  cursor: pointer;
}


.dropdown {
    position: absolute;
    top: 150%;
    right: 0;
    background: #2c2c2c;
    border: 1px solid #9c9c9c;
    border-radius: 6px;
    padding: 1vh 1vw;
    display: flex;
    flex-direction: column;
    min-width: 7vw;
    z-index: 10;
}
.dropdown span:hover {
  background-color: rgb(77, 77, 77);
}

.totals {
    display: flex;
    justify-content: space-evenly;
    margin-bottom: 1rem; 
}

.totals div {
    border: 1px solid #ccc;
    padding: 1vh 1vw;
    border-radius: 0.5rem;
    width: 40%;
    background-color: #3e3e3e;
    display: flex;
    align-items: center;
    justify-content: space-evenly;
}

</style>
