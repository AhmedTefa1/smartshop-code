import React, { useEffect, useState } from "react";
import { Formik, Form, useField } from "formik";
import * as Yup from "yup";
import { Helmet } from "react-helmet";

/* =========================
   Reusable Input Component
========================= */
function MyTextInput({ label, ...props }) {
  const [field, meta] = useField(props);

  return (
    <div className="mb-3">
      <label className="block text-sm font-semibold mb-1">
        {label}
      </label>

      <input
        {...field}
        {...props}
        className={`w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500
        ${meta.touched && meta.error ? "border-red-500" : "border-gray-300"}`}
      />

      {meta.touched && meta.error && (
        <p className="text-red-500 text-xs mt-1">
          {meta.error}
        </p>
      )}
    </div>
  );
}

/* =========================
        Cart Component
========================= */
export default function Cart() {
  const [cart, setCart] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    getUserCart();
  }, []);

  /* ================= Cart API ================= */
  async function getUserCart() {
    const res = await fetch(
      "https://ecommerce.routemisr.com/api/v1/cart",
      { headers: { token } }
    );
    const data = await res.json();
    setCart(data);
  }

  async function updateCount(id, count) {
    if (count < 1) return;

    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          token,
        },
        body: JSON.stringify({ count }),
      }
    );

    const data = await res.json();
    setCart(data);
  }

  async function removeItem(id) {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/cart/${id}`,
      {
        method: "DELETE",
        headers: { token },
      }
    );
    const data = await res.json();
    setCart(data);
  }

  /* ================= Checkout ================= */
  async function checkout(cartId, shippingData) {
    const res = await fetch(
      `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          token,
        },
        body: JSON.stringify({
          shippingAddress: shippingData,
        }),
      }
    );

    const data = await res.json();

    if (data.status === "success") {
      window.location.href = data.session.url;
    }
  }

  /* ================= Loader ================= */
  if (!cart) {
    return (
      <div className="flex justify-center items-center h-[80vh]">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-500"></div>
      </div>
    );
  }

  return (
    <>
    <Helmet>
        <title>Cart</title>
        <meta
          
        />
        <favicon link={<link rel="icon" href="/favicon.ico" />} />
      </Helmet>
    <div className="pt-20 bg-gray-100 min-h-screen">
      <h1 className="text-center text-2xl font-bold mb-6">
        Cart Items
      </h1>

      <div className="mx-auto max-w-5xl px-6 md:flex md:space-x-6">

        {/* ================= Cart Items ================= */}
        <div className="md:w-2/3 max-h-[420px] overflow-y-auto pr-2">
          {cart.data.products.map((item) => (
            <div
              key={item.product._id}
              className="mb-6 rounded-lg bg-white p-6 shadow-md sm:flex"
            >
              <img
                src={item.product.imageCover}
                alt={item.product.title}
                className="w-full rounded-lg sm:w-40"
              />

              <div className="sm:ml-4 sm:flex sm:w-full sm:justify-between">
                <div className="mt-5 sm:mt-0">
                  <h2 className="text-lg font-bold text-gray-900">
                    {item.product.title}
                  </h2>
                  <p className="mt-1 text-xs text-gray-700">
                    {item.product.category.name}
                  </p>
                </div>

                <div className="mt-4 sm:mt-0">
                  {/* Quantity */}
                  <div className="flex items-center mb-3">
                    <span
                      onClick={() =>
                        updateCount(item.product._id, item.count - 1)
                      }
                      className="cursor-pointer rounded-l bg-gray-100 py-1 px-3 hover:bg-blue-500 hover:text-white"
                    >
                      -
                    </span>

                    <input
                      readOnly
                      className="h-8 w-8 border bg-white text-center text-xs"
                      value={item.count}
                    />

                    <span
                      onClick={() =>
                        updateCount(item.product._id, item.count + 1)
                      }
                      className="cursor-pointer rounded-r bg-gray-100 py-1 px-3 hover:bg-blue-500 hover:text-white"
                    >
                      +
                    </span>
                  </div>

                  {/* Price & Remove */}
                  <div className="flex items-center space-x-4">
                    <p className="text-sm font-semibold">
                      {item.price * item.count} EGP
                    </p>

                    <svg
                      onClick={() => removeItem(item.product._id)}
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="h-5 w-5 cursor-pointer hover:text-red-500"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ================= Summary + Shipping ================= */}
        <div className="md:w-1/3 rounded-lg border bg-white p-6 shadow-md mt-6 md:mt-0">
          <div className="flex justify-between mb-2">
            <p className="text-gray-700">Subtotal</p>
            <p className="text-gray-700">
              {cart.data.totalCartPrice} EGP
            </p>
          </div>

          <div className="flex justify-between">
            <p className="text-gray-700">Shipping</p>
            <p className="text-gray-700">Free</p>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between mb-4">
            <p className="text-lg font-bold">Total</p>
            <p className="text-lg font-bold">
              {cart.data.totalCartPrice} EGP
            </p>
          </div>

          {/* ================= Shipping Form ================= */}
          <Formik
            initialValues={{
              city: "",
              phone: "",
              details: "",
            }}
            validationSchema={Yup.object({
              city: Yup.string().required("City is required"),
              phone: Yup.string()
                .matches(/^01[0-2,5]{1}[0-9]{8}$/, "Invalid phone number")
                .required("Phone is required"),
              details: Yup.string().required("Address is required"),
            })}
            onSubmit={(values) => {
              checkout(cart.data._id, values);
            }}
          >
            {({ isSubmitting }) => (
              <Form>
                <h3 className="text-lg font-bold mb-3">
                  Shipping Address
                </h3>

                <MyTextInput
                  label="City"
                  name="city"
                  type="text"
                  placeholder="Cairo"
                />

                <MyTextInput
                  label="Phone"
                  name="phone"
                  type="tel"
                  placeholder="01xxxxxxxxx"
                />

                <MyTextInput
                  label="Address Details"
                  name="details"
                  type="text"
                  placeholder="Street, building, floor..."
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="mt-4 w-full rounded-md bg-blue-500 py-2 font-semibold text-white hover:bg-blue-600"
                >
                  {isSubmitting ? "Processing..." : "Check out"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div></>
  );
}
