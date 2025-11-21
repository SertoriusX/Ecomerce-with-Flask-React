import { useContext, useEffect, useState } from "react"
import axios from "axios"
import UserContext from "../context/UserContext"

const AdminSeeProfileHook=(url)=>{
    const {token}=useContext(UserContext)
    const[data,setData]=useState([])

    useEffect(()=>{
        axios.get(`${url}/admin/users`,{
            headers:{Authorization:`Bearer ${token}`}
        })
        .then((res)=>{setData(res.data)}).catch((err)=>{console.error(err);
        })
    },[token])
    return [data,setData]
}

export default AdminSeeProfileHook