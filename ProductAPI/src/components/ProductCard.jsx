import React from 'react'

function ProductCard({product}) {
  return (
    <div className='w-full h-auto p-4 m-4 rounded-2xl shadow-xl bg-pink-200 hover:scale-105 transition duration-300'>
      <img  src = {product.thumbnail}
          alt = {product.title}
          className = 'mb-4 w-full h-20 object-cover rounded-2xl shadow-xl'
          />

      <h3 className='text-2xl font-semibold'>{product.title}</h3>
      <h4 className='text-3xl font-bold'>{product.price}</h4>
      <button className='rounded-2xl p-4 m-4 shadow-xl border-0 bg-blue-500 text-white hover:bg-blue-700 cursor-pointer'>
        Add to  cart
      </button>
    </div>
  )
}

export default ProductCard