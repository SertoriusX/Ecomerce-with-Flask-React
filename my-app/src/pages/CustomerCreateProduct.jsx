import React from 'react'
import CreateProduct from '../components/customer/CreateProduct'
import CustomersCreateProductHook from '../hook/CustomersCreateProductHook'
import BaseUrl from '../api/BaseUrl'
import ProductTable from '../components/customer/ProductTable'

export default function AdminCreateProduct() {
    const {productForm, setProductForm, handleChange, onSendProduct,msg,error,product,setProduct}= CustomersCreateProductHook(BaseUrl)
  return (
    <div>
        <h1>Customers only</h1>
        <CreateProduct productForm={productForm} setProductForm={setProductForm} handleChange={handleChange} onSendProduct={onSendProduct} msg={msg} error={error}/>
        <ProductTable product={product} setProduct={setProduct}/>
    </div>
  )
}
