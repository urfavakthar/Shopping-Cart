import  { useState } from 'react'
import data from '../assets/product.json'
import { Product } from './Product'
import './Home.css'

export const Home = () => {
  const [products] = useState(data)
  return (
    <div className='product-container'>
      {products.map((product)=>(
         <Product  key={product.id}  product={product} /> //  product  is a props which   is passed to  the product  component
      ))}
    </div>
  )
}
