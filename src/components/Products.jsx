import '../index.css';
import { Link } from 'react-router-dom';
import { useContext, useState } from 'react';
import { Authcontext } from "./contextcomponents/Authcontext";
import { addProductToCart } from './cartfunction';

export default function Products({ products }) {
  const { usertoken } = useContext(Authcontext);

  const [click, setClick] = useState({});

  const handleAddToCart = async (id) => {
    setClick(prev => ({ ...prev, [id]: true })); 
    try {
      await addProductToCart(id, usertoken);
    } catch (error) {
      console.log(error);
    } finally {
      setClick(prev => ({ ...prev, [id]: false })); 
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product._id}
            className="bg-white shadow-md rounded-lg max-w-sm dark:bg-gray-800 dark:border-gray-700 overflow-hidden hover:shadow-lg transition-shadow duration-300"
          >
            <Link to={"/productdetails/" + product._id} state={{ product }}>
              <img
                className="rounded-t-lg p-4 h-56 w-full object-contain"
                src={product.imageCover}
                alt={product.title}
              />
            </Link>

            <div className="px-5 pb-5">
              <Link to={"/productdetails/" + product._id} state={{ product }}>
                <h3 className="text-gray-900 font-semibold text-md tracking-tight dark:text-white">
                  {product.title.split(" ").slice(0, 4).join(" ")}
                </h3>
              </Link>

              <div className="flex items-center mt-3 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-300"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
                <span className="bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2.5 py-0.5 rounded dark:bg-blue-200 dark:text-blue-800 ml-3">
                  5.0
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-gray-900 dark:text-white">
                  {product.price} EGP
                </span>

                <button
                  className="text-white bg-blue-700 hover:bg-blue-800 
                             focus:ring-4 focus:ring-blue-300 
                             font-medium rounded-lg text-sm px-4 py-2 text-center 
                             dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                  onClick={() => handleAddToCart(product._id)}
                >
                  {click[product._id] ? (
                    <div className="flex justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                    </div>
                  ) : (
                    "Add to cart"
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
