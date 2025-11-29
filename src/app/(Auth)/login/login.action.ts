'use server'

import { cookies } from "next/headers";
import { LoginFormType } from "./login.type";

export async function handelLogin(data:LoginFormType){
        
            const res=await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin",{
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