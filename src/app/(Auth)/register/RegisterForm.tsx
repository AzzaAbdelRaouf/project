'use client';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input';
import { zodResolver } from '@hookform/resolvers/zod';
import { constants } from 'node:buffer';
import React from 'react'
import {useForm } from 'react-hook-form'
import { RegisterSchema } from './register.schema';
import { RegisterFormType } from './register.type';
import { handelRegister } from './register.action';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';


export default function RegisterForm() {
  
  const Router =  useRouter();
     const RhfObj=useForm({
      resolver:zodResolver(RegisterSchema),
     });
    const{control,handleSubmit}= RhfObj;
   async function mySubmit(data: RegisterFormType){
      console.log(data)
     const resOutput=await handelRegister(data);
     if( resOutput===true){
      toast.success("Congrats! You are registered successfully",{position: 'top-right',duration: 3000});
      Router.push('/login');
     }
      else{
        toast.error( resOutput,{position: 'top-right',duration: 3000,});
      }

    }
  return (
    
<Form {...RhfObj}>
  <form onSubmit={handleSubmit(mySubmit)}>
    <FormField
    control={control}
    name="name"
    render={({field}) => (
      <FormItem>
        <FormLabel> Usename:</FormLabel>
        <FormControl>
         
          { /* Your form field */}
          <Input{...field} type='text'/>
        </FormControl>
        {/* <FormDescription /> */}
        <FormMessage />
      </FormItem>
    )}
  />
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
  <FormField
    control={control}
    name="rePassword"
    render={({field}) => (
      <FormItem>
        <FormLabel> Confirm password:</FormLabel>
        <FormControl>
         
          { /* Your form field */}
          <Input{...field} type='password'/>
        </FormControl>
        {/* <FormDescription /> */}
        <FormMessage />
      </FormItem>
    )}
  />
  <FormField
    control={control}
    name="phone"
    render={({field}) => (
      <FormItem>
        <FormLabel> UserPhone:</FormLabel>
        <FormControl>
         
          { /* Your form field */}
          <Input{...field} type='tel'/>
        </FormControl>
        {/* <FormDescription /> */}
        <FormMessage />
      </FormItem>
    )}
  />
  <Button className='my-3'>Register</Button>
  </form>
</Form>
    
  )
}
