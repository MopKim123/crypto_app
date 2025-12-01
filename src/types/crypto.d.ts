export interface CryptoResponse {
  rank: number
  name: string
  symbol: string
  priceUsd: number
  marketCapUsd: number 
  supply: number 
  changePercent24Hr: number 
}  

export interface PortfolioResponse {
  id: number
  portfolioName: string 
  created_at: string
}  

export interface PortfolioRequest {
  userId: number
  portfolioName: string  
}  

 
export interface HoldingRequest {
  portfolioId: number
  assetSymbol: string 
  amount: number
} 
export interface HoldingResponse {
  id: number
  assetSymbol: string 
  amount: number
} 