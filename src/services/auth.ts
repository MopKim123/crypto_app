// import type { CourseListResponse, FilterRequest, Student, StudentListResponse, StudentRequest } from "@/types/student"

import type { LoginRequest, LoginResponse } from "../types/auth" 

const API_BASE_URL = import.meta.env.VITE_API_URL 

export async function login( user: LoginRequest): Promise<LoginResponse> {   

    const res = await fetch(`${API_BASE_URL}/api/users/login`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
        },  
        body: JSON.stringify(user), 
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
    const json = await res.json() 
    console.log(json)

    return json 
}

export async function registerUser( user: LoginRequest): Promise<void> {   
    console.log(user)
    const res = await fetch(`${API_BASE_URL}/api/users/register`, {
        method: "POST",
        headers: { 
            "Content-Type": "application/json",
        },  
        body: JSON.stringify(user), 
    })

    if (!res.ok) throw new Error(`Fetch failed: ${res.status}`) 
}

// export async function getAllCourse(): Promise<CourseListResponse> {   
//     const res = await fetch(`${API_BASE_URL}/courses`, {
//         method: "GET",
//         headers: { 
//             "Content-Type": "application/json", 
//         }, 
//         credentials: "include",
//     })

//     if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
//     const json = await res.json()   
//     // console.log(json.data.course)

//     return json.data
// }

// export async function addStudent(student: Student): Promise<Student> { 

//     const res = await fetch(`${API_BASE_URL}/students`, {
//         method: "POST",
//         headers: { 
//             "Content-Type": "application/json",
//         },  
//         body: JSON.stringify(student), 
//     })

//     if (!res.ok) throw new Error(`Registration failed: ${res.status}`)
//     const json = await res.json()   

//     return json.data
// }

// export async function updateStudent(token: string, id = 0, student: StudentRequest): Promise<Student> { 

//     const res = await fetch(`${API_BASE_URL}/students/${id}`, {
//         method: "PUT",
//         headers: { 
//             "Content-Type": "application/json",
//             "Authorization": `Bearer ${token}`
//         }, 
//         body: JSON.stringify(student),
//         credentials: "include",
//     })

//     if (!res.ok) throw new Error(`Update failed: ${res.status}`)
//     const json = await res.json()   

//     return json.data
// }

// export async function deleteById(token: string, id = 0): Promise<null> { 

//     const res = await fetch(`${API_BASE_URL}/students/${id}`, {
//         method: "DELETE",
//         headers: { 
//             "Content-Type": "application/json", 
//             "Authorization": `Bearer ${token}`
//         }, 
//         credentials: "include",
//     })

//     if (!res.ok) throw new Error(`Delete failed: ${res.status}`) 
//     return null
// } 