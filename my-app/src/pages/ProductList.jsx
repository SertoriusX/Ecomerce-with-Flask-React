import React from 'react'
import ProductCard from '../components/customer/ProductCard'
import ProductHook from '../hook/ProductHook'
import BaseUrl from '../api/BaseUrl'

export default function ProductList() {
    const[data]=ProductHook(`${BaseUrl}/product`)
  return (
    <div>
        <ProductCard data={data}/>
      
    </div>
  )
}
