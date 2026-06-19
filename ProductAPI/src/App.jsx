import React, { useEffect, useState } from 'react'
import ProductList from './components/ProductList';
import SkeletonUI from './components/SkeletonUI';

function App () {
    const [products, setProducts] = useState([]);
    const [loading,setLoading] = useState(true);

    async function getProducts(){
      try{
      const response = await fetch('https://dummyjson.com/products')
      const data =  await response.json();
      setProducts(data.products);
      }
      catch (error) {
         console.log(error)
      }
      finally{

      }
    }
    useEffect(() => {
  getProducts();
}, []);
    
  return (
   {<>
    loading ? (
      <div>
        {[...Array(8)].map((_,index) => (
          <SkeletonUI key = {index}/>
          )
          )}
       
      </div>

    ) : (
    <div>
     
      <ProductList products={products} />
    </div>)

    </>}
  )
}

export default App