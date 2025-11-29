import React from 'react'
import MySwiper from '../mySwiper/MySwiper'
import img1 from '@Imges/slider-image-1.jpeg';
import img2 from'@Imges/slider-image-2.jpeg';
import img3 from'@Imges/slider-image-3.jpeg';
import blog1 from '@Imges/blog-img-1.jpeg';
import blog2 from'@Imges/blog-img-2.jpeg';
import Image from 'next/image';
export default function HomeSlider(){
    return(
            <div className=" px-10 flex py-5">
                <MySwiper imagesList={[img1.src,img2.src,img3.src]}/>
                <div className='w-1/4'>
                <Image src={blog1} className='w-full h-[200px]' alt='blog1'/>
                <Image src={blog2}className='w-full h-[200px]'  alt='blog2'/>
                </div>
        
            </div>

    )
}