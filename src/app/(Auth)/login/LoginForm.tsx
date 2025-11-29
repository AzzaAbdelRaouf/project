
'use client';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { constants } from 'node:buffer';
import React from 'react'
import {useForm } from 'react-hook-form'
import { LoginSchema} from './login.schema';
import { LoginFormType } from './login.type';
import { handelLogin } from './login.action';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';


export default function LoginForm() {
    const Router =  useRouter();
  
     const RhfObj=useForm({
      resolver:zodResolver(LoginSchema),
     });
    const{control,handleSubmit}= RhfObj;
   async function mySubmit(data: LoginFormType){


   const res= await signIn('credentials',{...data,redirect:false,callbackUrl:'/'})
    if(res?.ok){
        toast.success("Welcome Back",{position: 'top-right',duration: 3000});
      window.location.href='/';
    }
    else{
          toast.error("Email Or Password is in-Correct",{position: 'top-right',duration: 3000,});
    }
    
    

    }
  return (
    
<Form {...RhfObj}>
  <form onSubmit={handleSubmit(mySubmit)}>
    
  <FormField
    control={control}
    name="email"
    render={({field}) => (
      <FormItem>
        <FormLabel>Email:</FormLabel>
        <FormControl>
         
          { /* Your form field */}
          <Input{...field} type='email'/>
        </FormControl>
        {/* <FormDescription /> */}
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={control}
    name="password"
    render={({field}) => (
      <FormItem>
        <FormLabel>Password:</FormLabel>
        <FormControl>
         
          { /* Your form field */}
          <Input{...field} type='password'/>
        </FormControl>
        {/* <FormDescription /> */}
        <FormMessage />
      </FormItem>
    )}
  />
  
  
  <Button className='my-3'>Login</Button>
  </form>
</Form>
    
  )
}
