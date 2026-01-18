import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Products from './Products'
import { useQuery } from '@tanstack/react-query';
import Slider from 'react-slick';
import { Helmet } from 'react-helmet';

export default function Home() {
 var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 7,
    slidesToScroll: 3,
    autoplay: true,
    autoplaySpeed: 2000,
  };



  function gitcategories() {
    return axios.get(
      'https://ecommerce.routemisr.com/api/v1/categories'
    );
  }
  const { data: categoriesData, isLoading: isCategoriesLoading } = useQuery({
    queryKey: ['categories'],
    queryFn: gitcategories
  });

    function gitProducts() {
    return axios.get(
      'https://ecommerce.routemisr.com/api/v1/products'
    );
  }
  const { data, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: gitProducts
  });
    const products = (data?.data?.data || []).map(product => ({
    ...product,
  }));



  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  }

  return (
  <>
  <Helmet>
        <title>Home</title>
        <meta
          name="description"
          content="Browse all available products in our store"
        />
        <favicon link={<link rel="icon" href="/favicon.ico" />} />
      </Helmet>
  <div className='md:block hidden'>
    <Slider {...settings}>
    {categoriesData?.data?.data.map(category =>
      <div key={category._id} className=' my-4 '>
        <img src={category.image} alt={category.name} className='h-[180px]'style={{objectFit:'cover'}}/>
      </div>
    )}
  </Slider>
  </div>
  
  {console.log(categoriesData?.data?.data)}
  <Products products={products}/>;
  </>
)
}
