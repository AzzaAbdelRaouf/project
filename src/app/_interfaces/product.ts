export type ProductType ={
    id:string;
    imageCover:string;
    title:string;
    description:string;
    category:CategoryType;
    brand:BrandType;
    price:number;
    ratingsAverage:number;
     priceAfterDiscount?:number;
    
}
export type CategoryType={
    
      _id:string,
      name:string,
      slug:string,
      image:string,
    

}
export type BrandType={

      _id: string,
      name: string,
      slug: string,
      image: string,
    }
