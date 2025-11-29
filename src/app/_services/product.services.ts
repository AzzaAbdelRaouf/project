import { ProductType } from "../_interfaces/product";

  export async function getAllProducts():Promise<ProductType[]|null>
 {
   try{
    const res= await fetch('https://ecommerce.routemisr.com/api/v1/products')
   const finalRes=await res.json();
   return(finalRes.data)

   }catch(err){
    console.log(err)
    return null;

   }
 }
 export async function getSpecificProduct(id:string):Promise<ProductType|null>{
   try{
    const res=await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    const finalRes=await res.json();
    return(finalRes.data)

   }catch(err){
    return null;
   }
 }