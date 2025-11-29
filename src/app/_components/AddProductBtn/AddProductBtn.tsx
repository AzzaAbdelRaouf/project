'use client';
import { addProductToCart } from "@/app/cart/cart.action";
import { Button } from "@/components/ui/button";

export function AddProductBtn({id}:{id:string}) {
    function handleAddToCart(){
        console.log("added to cart",id);
        addProductToCart(id);
    }
    return (
        <Button  className='w-full cursor-pointer'onClick={handleAddToCart}>Add to cart</Button>
    )
}