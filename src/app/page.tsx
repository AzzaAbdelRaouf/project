import React, { lazy, Suspense } from 'react'
import ProductCard from './_components/ProductCard/ProductCard';
import { getAllProducts } from './_services/product.services';
import HomeSlider from './_components/HomeSlider/HomeSlider';
// import CataegoriesSlider from './_components/CategoriesSlider/CategoriesSlider';
const CataegoriesSlider=lazy(()=>import('./_components/CategoriesSlider/CategoriesSlider'));
export default async function Home() {
   
  const allProducts= await getAllProducts();
 return (
  <>
   
   <div className='flex flex-col gap-5'>
     <HomeSlider/>
     <div className='px-10'>
         <Suspense fallback={<h1>Loading...........</h1>}>
          <CataegoriesSlider/>
          </Suspense>
     </div>
   </div>
   
 
    <div className='grid grid-cols-4 gap-5 w-3/4 mx-auto'>
      {allProducts?.map(product =><ProductCard key={product.id}  product={product}/>)}
    </div>
  </>   
 )
};

