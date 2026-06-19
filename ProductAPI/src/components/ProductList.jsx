import React from 'react'
import ProductCard from './ProductCard'

function ProductList({products}) {
  return (
    <div className='grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4'>
      {
        products.map((product)=>(
          <ProductCard product = {product} key = {product.id} />

        ))
      }
      
    </div>
  )
}

export default ProductList