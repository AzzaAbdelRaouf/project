import { log } from "console";
import { jwtDecode } from "jwt-decode";
import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig:NextAuthOptions = {
    providers: [
        Credentials({
            name:"FreshCart",
            authorize: async function(credentials,req){
                    
            const res=await fetch("https://ecommerce.routemisr.com/api/v1/auth/signin",{
              method:"POST",
              body:JSON.stringify(credentials),
              headers:{'Content-Type':'application/json'}});
                 const finalRes=await  res.json();
                 console.log(finalRes)
                 if( finalRes.message=='success'){
                   const decodeObject:{id:string}= jwtDecode(finalRes.token)
                    return {

                        id:' decodeObject.id',
                        name:finalRes.user.name,
                        email:finalRes.user.email,
                       credentialsToken:finalRes.token,
                    }


                 }
                 return null;

            },

            credentials:{
                email:{type:'email'},
                password:{type:'password'},
            }
        })
     
    ],
    pages:{
        signIn:'/login',
    },

     callbacks:{
        jwt(params) {
            if(params.user){
             params.token. credentialsToken= params.user?.credentialsToken;
             params.token.userId= params.user?params.user.id:'';
            }
            
            return params.token;
        },
        session(params) {
            console.log("params",params);
            params.session.user.id= params.token.userId;
            return params.session;
        },
     },

     session:{
       maxAge :60*60*24
     }






}