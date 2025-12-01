// import type { CourseListResponse, FilterRequest, Student, StudentListResponse, StudentRequest } from "@/types/student"

import type { CryptoResponse, HoldingRequest, HoldingResponse, PortfolioRequest, PortfolioResponse } from "../types/crypto"

const API_BASE_URL = import.meta.env.VITE_API_URL 

export async function getAssets(): Promise<Array<CryptoResponse>> {   

    const res = await fetch(`${API_BASE_URL}/api/prices/refresh`, {
        method: "GET",
        headers: { 
            "Content-Type": "application/json", 
        },  
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
    const json = await res.json() 

    return json 
}




export async function getPortfolios(): Promise<Array<PortfolioResponse>> {   
    const userId = localStorage.getItem("crypto_user_id")
    const token = localStorage.getItem("crypto_token")
    const res = await fetch(`${API_BASE_URL}/api/portfolios/user/${userId}`, {
        method: "GET",
        headers: { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },  
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
    const json = await res.json()  

    return json 
}
export async function addPortfolio(portfolio: PortfolioRequest): Promise<void> {   
    const token = localStorage.getItem("crypto_token")
    const res = await fetch(`${API_BASE_URL}/api/portfolios`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },  
        body: JSON.stringify(portfolio),
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`) 
}
export async function updatePortfolio(id: number,portfolio: PortfolioRequest): Promise<void> {   
    const token = localStorage.getItem("crypto_token")
    const res = await fetch(`${API_BASE_URL}/api/portfolios/${id}`, {
        method: "Put",
        headers: { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },  
        body: JSON.stringify(portfolio),
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`) 
}
export async function deletePortfolio(portfolio: PortfolioResponse): Promise<void> {   
    const token = localStorage.getItem("crypto_token")
    const res = await fetch(`${API_BASE_URL}/api/portfolios/${portfolio.id}`, {
        method: "DELETE",
        headers: { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },   
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`) 
}




export async function getHoldings(portfolioId: number): Promise<Array<HoldingResponse>> {   
    const token = localStorage.getItem("crypto_token")
    const res = await fetch(`${API_BASE_URL}/api/holdings/portfolio/${portfolioId}`, {
        method: "GET",
        headers: { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },  
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
    const json = await res.json()  

    return json 
}
export async function addHoldings(holding: HoldingRequest): Promise<void> {   
    const token = localStorage.getItem("crypto_token")
    const res = await fetch(`${API_BASE_URL}/api/holdings`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },  
        body: JSON.stringify(holding),
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`) 
}
export async function editHoldings(id: number,holding: HoldingRequest): Promise<void> {   
    const token = localStorage.getItem("crypto_token")
    const res = await fetch(`${API_BASE_URL}/api/holdings/${id}`, {
        method: "PUT",
        headers: { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },  
        body: JSON.stringify(holding),
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`) 
}
export async function deleteHolding(holding: HoldingResponse): Promise<void> {   
    const token = localStorage.getItem("crypto_token")
    const res = await fetch(`${API_BASE_URL}/api/holdings/${holding.id}`, {
        method: "DELETE",
        headers: { 
            "Content-Type": "application/json", 
            "Authorization": `Bearer ${token}`
        },   
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`) 
}
 