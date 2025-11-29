import { CategoryType } from "../_interfaces/product";

export async function getAllCategories():Promise<null|CategoryType[]>{
    try{
     const res=await fetch('https://ecommerce.routemisr.com/api/v1/categories')
     const finalRes=await res.json();
     console.log("categories",finalRes);
     return finalRes.data;


    }catch(err){
        console.log("error",err);
        return null;

    }
}