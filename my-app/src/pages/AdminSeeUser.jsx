import React from 'react'
import AdminSeeProfileHook from '../hook/AdminSeeProfileHook'
import BaseUrl from '../api/BaseUrl'
import AdminSeeUsers from '../components/admin/AdminSeeUsers'
export default function AdminSeeUser() {
    const [data,setData]=AdminSeeProfileHook(BaseUrl)
  return (
    <div>
        
      <AdminSeeUsers data={data} setData={setData}/>
    </div>
  )
}
