import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getMyUserToken(){
    const cookie=await cookies();
   const seesionToken= cookie.get('next-auth.session-token')?.value;
   if(!seesionToken){
    console.error('error session token not found');
    return null;
   }
   if(!process.env.NEXTAUTH_SECRET){
    console.error('NEXTAUTH_SECRET is not defined');
    return null;
   }
   const secretKey= new TextEncoder().encode(process.env.NEXTAUTH_SECRET);
   try{
    const decodedToken =await decode({token:seesionToken ,secret:secretKey as unknown as string});
     console.log('decodedToken sucsses');
     
       return decodedToken?.credentialsToken;
   }catch(err){
    console.error('error decoding token', err);
    return null;
   }


}