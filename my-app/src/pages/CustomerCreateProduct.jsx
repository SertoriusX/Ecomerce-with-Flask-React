import React, { useState } from 'react'
import CreateProduct from '../components/customer/CreateProduct'
import CustomersCreateProductHook from '../hook/CustomersCreateProductHook'
import BaseUrl from '../api/BaseUrl'
import ProductTable from '../components/customer/ProductTable'

export default function AdminCreateProduct() {
    const {productForm, setProductForm, handleChange, onSendProduct,msg,error,product,setProduct}= CustomersCreateProductHook(BaseUrl)
    const[see,setSee]=useState(null)
    return (
    <div>
      <div className='d-flex justify-content-center mt-5'>      <button className='btn btn-primary' onClick={()=>setSee(!see)}>Create Product</button>
</div>
      {see&&(        <CreateProduct setSee={setSee} see={see} productForm={productForm} setProductForm={setProductForm} handleChange={handleChange} onSendProduct={onSendProduct} msg={msg} error={error}/>
)}
        <ProductTable product={product} setProduct={setProduct}/>
    </div>
  )
}
