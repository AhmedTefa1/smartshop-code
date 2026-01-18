import axios from "axios";
import { Bounce, toast } from "react-toastify";


export async function addProductToCart(productId,usertoken) {

  let { data } = await axios.post(
    "https://ecommerce.routemisr.com/api/v1/cart",
    {
      productId: productId,
    }, {
    headers: {
      token: usertoken
    },

  })

  console.log(data);
  toast.success(data.message, {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    transition: Bounce,
  });

}