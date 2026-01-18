import axios from "axios";
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";




export default function Productdetails() {
  let [product, setProduct] = useState(null);
  let { id } = useParams();

  useEffect(() => {
    githProductDetails();
  }, []);

  async function githProductDetails() {
    let { data } = await axios.get(
      "https://ecommerce.routemisr.com/api/v1/products/" + id
    );
    setProduct(data.data);
  }

  return (
    <>
    <Helmet>
        <title>details</title>
        <meta  />
      </Helmet>
      {product ? (
        <div className="min-h-screen flex justify-center items-center">
          <div className="flex max-w-4xl w-full bg-white shadow-2xl rounded-lg overflow-hidden">

            {/* IMAGE */}
            <div
              className="w-1/2 bg-cover bg-center h-96"
              style={{ backgroundImage: `url(${product.imageCover})` }}
            ></div>

            {/* CONTENT */}
            <div className="w-1/2 p-6">
              <h1 className="text-gray-900 font-bold text-3xl">
                {product.title}
              </h1>

              <p className="mt-4 text-gray-600">
                {product.description}
              </p>

              <div className="flex items-center mt-4">
                ⭐⭐⭐⭐☆
              </div>

              <div className="flex items-center justify-between mt-6">
                <h1 className="text-gray-700 font-bold text-2xl">
                  {product.price} $
                </h1>

                <button className="px-4 py-2 bg-gray-800 text-white text-sm font-bold uppercase rounded hover:bg-gray-700">
                  Add to Cart
                </button>
              </div>
            </div>

          </div>
        </div>
      ) : (
        <div className="flex justify-center items-center min-h-screen">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
        </div>
      )}
    </>
  );
}
