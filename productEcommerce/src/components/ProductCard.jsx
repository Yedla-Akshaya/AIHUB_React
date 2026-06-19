// import React from 'react'

// const ProductCard = ({ product }) => {
//     const outofstock=<p style={{color:'red'}}>Out of Stock</p>
//     let ratingDisplay=""
//     if(product.rating===1){
//         ratingDisplay='⭐'
//     }
//     else if(product.rating===2){
//         ratingDisplay='⭐⭐'
//     }
//     else if(product.rating===3){
//         ratingDisplay='⭐⭐⭐'}
//     else if(product.rating===4){
//         ratingDisplay='⭐⭐⭐⭐'
//     }
//     else if(product.rating===5){
//         ratingDisplay='⭐⭐⭐⭐⭐'
//     }
   
//   return (

  
//     <div className='card'>
      
//        <img src={product.imgsrc} alt="product" width="150px" height="150px"></img>
//       <h2>{product.Name}</h2>
//       <p>₹{product.price}/-</p>
//         <p>{ratingDisplay}</p>
//       {/* conditional rendering */}
//       {product.isavailable ? <button>Add {product.Name} to Cart</button> : outofstock}
//     </div>
//   )
// }


// export default ProductCard


import React from 'react'
import styles from './ProductCard.module.css'

const ProductCard = ({ product }) => {
    const outofstock=<p style={{color:'red'}}>Out of Stock</p>
    let ratingDisplay=""
    if(product.rating===1){
        ratingDisplay='⭐'
    }
    else if(product.rating===2){
        ratingDisplay='⭐⭐'
    }
    else if(product.rating===3){
        ratingDisplay='⭐⭐⭐'}
    else if(product.rating===4){
        ratingDisplay='⭐⭐⭐⭐'
    }
    else if(product.rating===5){
        ratingDisplay='⭐⭐⭐⭐⭐'
    }
   
  return (

  
    <div className="card">
      
       <img src={product.imgsrc} alt="product" width="150px" height="150px"></img>
      <h2>{product.Name}</h2>
      <p>₹{product.price}/-</p>
        <p>{ratingDisplay}</p>
      {/* conditional rendering
      {product.isavailable ? <button>Add {product.Name} to Cart</button> : outofstock}}*/}
<button> add to cart</button>
<button className={`${styles.btn} ${styles.text} `}>Toggle mode </button>
    </div>


  )}



export default ProductCard
