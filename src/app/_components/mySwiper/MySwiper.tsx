'use client'
import { Swiper, SwiperSlide} from 'swiper/react';

// Import Swiper styles
import 'swiper/css';

export default function MySwiper({imagesList ,spaceBetween=10,slidesPerView=1}:
    { imagesList:string[],
      spaceBetween?:number,
      slidesPerView?:number
    }) {
   
  return (
    <Swiper
      spaceBetween={spaceBetween}
      slidesPerView={slidesPerView}
      className='w-full'
      loop={true}
    //   onSlideChange={() => console.log('slide change')}
    //   onSwiper={(swiper) => console.log(swiper)}
    >
      {imagesList.map(src=> <SwiperSlide key={src}>
        <img src={src} alt='slider image' className='w-full h-[400px] mx-10'/>
      </SwiperSlide>)}
       
      
    </Swiper>
  );
};