import React, { useState } from 'react'
import UserContext from './UserContext'
export default function UserContextProvider({children}) {
    const [token,setToken]=useState(()=>localStorage.getItem('token'))
    const [role,setRole]=useState(()=>localStorage.getItem('role'))
    const saveToken=(newToken,newRole)=>{
        localStorage.setItem('token',newToken)
        localStorage.setItem('role',newRole)
        setToken(newToken)
        setRole(newRole)

    }
    const logout=()=>{
        localStorage.removeItem('token')
        localStorage.removeItem('role')
        setToken(null)
        setRole(null)
    }
  return (
    <div>
        <UserContext.Provider value={{token,role,saveToken,logout}}>
            {children}
        </UserContext.Provider>
      
    </div>
  )
}
