'use server';
import { getMyUserToken } from "@/utils/utils"
export async function addProductToCart(productId:string){
    const token= await getMyUserToken();
   
    if(!token){
        console.error('no token found, user might not be authenticated');
        return;
    }
        try{
             const res= await fetch('https://ecommerce.routemisr.com/api/v1/cart',{
          method:'POST',
                  body:JSON.stringify({productId}),
        headers:{
            'Content-Type':'application/json',
            token:token as string
        }
       });
       if(!res.ok){
        const errorData=await res.text();
        console.error('API error',errorData,res.status);
        return;
       }
       const finalRes= await res.json();
       console.log('finalres sucsses',finalRes);
        }catch(err){
            console.error('network error',err);
        }

}