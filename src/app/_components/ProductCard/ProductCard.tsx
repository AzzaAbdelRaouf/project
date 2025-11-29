import React from 'react'
import { ProductCardProps } from './ProducCard.types'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { AddProductBtn } from '../AddProductBtn/AddProductBtn'


export default function ProductCard({product}:ProductCardProps) {
  return (
  
       <div className='bg-gray-400 rounded-lg' key={product.id}>
         <Link href={`/productDetails/${product.id}`}>   
            <img src={product.imageCover} className='w-full' alt={product.title}/>
            <h2>{product.title.split(" ",2).join(' ')}</h2>
            <h5>price:{product.priceAfterDiscount?<>
            <span className=' me-3'>{product.price}</span>
             <span>{product.priceAfterDiscount}</span>

             </>:<span>{product.price}</span>}LE</h5>
             <p>{product.ratingsAverage} <i className="fa-solid fas fa-star text-amber-300"></i></p>
             
            </Link>
             <AddProductBtn id={product.id}/>
        </div>
  
  )
}
