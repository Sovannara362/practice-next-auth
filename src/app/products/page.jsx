import React from 'react'
import getAllProductService from '@/services/product.service'
import ProductCardComponent from '@/components/ProductComponent';
export default async function page() {
  const products = await getAllProductService();
  return (
    <div className='p-10'>{
      products.payload.map((product)=>(
        <ProductCardComponent key={product.productId} product={product} />
      ))
    }</div>
  )
}
