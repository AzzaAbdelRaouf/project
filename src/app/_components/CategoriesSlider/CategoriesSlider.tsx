import { getAllCategories } from '@/app/_services/categories.servces';
import React from 'react'
import MySwiper from '../mySwiper/MySwiper';

export default async function CataegoriesSlider(){
 const allCategories= await getAllCategories();
 console.log( allCategories);
 if( allCategories==null){
   return;
 }
  return (
    <div className='mb-5'>
      < MySwiper slidesPerView={7} spaceBetween={30} imagesList={ allCategories.map(category=>category.image)} />
    
    </div>
  )
}
