import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import Products from './Products';
import { Helmet } from 'react-helmet';

export default function Allproducts() {

  function gitProducts() {
    return axios.get(
      'https://ecommerce.routemisr.com/api/v1/products'
    );
  }

  const { data, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: gitProducts
  });

  const products = data?.data?.data || [];

  if (isLoading) {
    return (
      <>
        <Helmet>
          <title>Loading Products...</title>
        </Helmet>

        <div className="flex justify-center items-center h-[80vh]">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
        </div>
      </>
    );
  }

  if (isError) {
    return (
      <>
        <Helmet>
          <title>Error | Products</title>
        </Helmet>

        <h2 className="text-center text-red-500">
          Error loading products
        </h2>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>All Products | E-Commerce</title>
        <meta
          name="description"
          content="Browse all available products in our store"
        />
        <favicon link={<link rel="icon" href="/favicon.ico" />} />
      </Helmet>

      <Products products={products} />
    </>
  );
}
