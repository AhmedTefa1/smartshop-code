import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";

export default function Brands() {

  function getBrands() {
    return axios.get("https://ecommerce.routemisr.com/api/v1/brands");
  }

  const { data, isLoading } = useQuery({
    queryKey: ["brands"],
    queryFn: getBrands,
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
    <div className="flex flex-wrap justify-center items-center">
      {data?.data?.data.map((brand) => (
        <Link
          key={brand._id}
          to={`/brand/${brand._id}`}
          className="m-4 p-4 border rounded hover:shadow-lg transition"
        >
          <img
            src={brand.image}
            alt={brand.name}
            className="w-32 h-32 object-contain"
          />
          <h3 className="text-center mt-2 font-semibold">
            {brand.name}
          </h3>
        </Link>
      ))}
    </div>
  </>);
}
