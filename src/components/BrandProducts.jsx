import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";

export default function BrandProducts() {
  const { id } = useParams();

  function getBrandProducts() {
    return axios.get(
      `https://ecommerce.routemisr.com/api/v1/products?brand=${id}`
    );
  }

  const { data, isLoading } = useQuery({
    queryKey: ["brandProducts", id],
    queryFn: getBrandProducts,
  });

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
        <title>brands</title>
        <meta
          name="description"
          content="Browse all available products in our store"
        />
        <favicon link={<link rel="icon" href="/favicon.ico" />} />
      </Helmet>
    <div className="container mx-auto px-6 pt-10">
      <h2 className="text-2xl font-bold mb-6 text-center">
        Brand Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {data?.data?.data.map((product) => (
          <div
            key={product._id}
            className="border p-4 rounded hover:shadow-lg transition"
          >
            <img
              src={product.imageCover}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />
            <h3 className="mt-3 font-semibold text-sm">
              {product.title}
            </h3>
            <p className="text-green-600 font-bold">
              {product.price} EGP
            </p>
          </div>
        ))}
      </div>
    </div>
  </>);
}
