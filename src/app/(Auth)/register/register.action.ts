'use server'

import { cookies } from "next/headers";
import { RegisterFormType } from "./register.type";

export async function handelRegister(data:RegisterFormType){
        
            const res=await fetch("https://ecommerce.routemisr.com/api/v1/auth/signup",{
              method:"POST",
              body:JSON.stringify(data),
              headers:{'Content-Type':'application/json'}});
              const finalRes=await res.json();
             console.log(finalRes)
             if(finalRes.message==='success'){
               const cookie=await cookies();
               cookie.set('user-token',finalRes.token,{
                  httpOnly:true,
                  sameSite:'strict',
               })
                return true;

             }
             else{
                return finalRes.message;
             }
    
          

}