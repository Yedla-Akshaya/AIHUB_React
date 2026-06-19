import React from 'react'

function SkeletonUI() {
  return (
    <div className='p-4 m-4 w-64 rounded-2xl shadow-xl bg-white animate-pulse'>
        {/* image */}
        <div className='w-48 h-30 rounded-2xl mb-3 shadow-xl bg-gray-300'></div>
        {/* product title */}
        <div className='w-40 h-7 bg-gray-300 mb-3 '/>

        {/* price */}
        <div className='w-20 h-6  bg-gray-300 mb-3 '/>

        {/* button */}
        <div className='w-full rounded-2xl p-4 m-4 shadow-xl border-0 bg-gray-300' />
      
    </div>
  )
}

export default SkeletonUI