import React, { useContext, useEffect } from "react";
import { Formik, Form, useField } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Authcontext } from "./contextcomponents/Authcontext";

function MyTextInput({ label, ...props }) {
  const [field, meta] = useField(props);

  return (
    <div className="mb-4">
      <label htmlFor={props.id} className="block font-bold mb-1">
        {label}
      </label>
      <input
        id={props.id}
        {...field}
        {...props}
        className={`w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${meta.touched && meta.error ? "border-red-500" : "border-gray-300"
          }`}
      />
      {meta.touched && meta.error ? (
        <div className="text-red-500 text-sm mt-1">{meta.error}</div>
      ) : null}
    </div>
  );
}

export default function Signin() {
  const navigate = useNavigate();

  const { setusertoken } = useContext(Authcontext);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border border-gray-200 rounded-lg shadow-md">
      <h1 className="text-center text-2xl font-bold mb-6">Login</h1>

      <Formik
        initialValues={{
          email: "",
          password: "",
        }}
        validationSchema={Yup.object({
          email: Yup.string().email("Invalid email").required("Required"),
          password: Yup.string().required("Required"),
        })}
        onSubmit={async (values, { setSubmitting }) => {
          try {
            const response = await axios.post(
              "https://ecommerce.routemisr.com/api/v1/auth/signin",
              values
            );

            console.log("API Response:", response.data);
            setusertoken(response.data.token);
            localStorage.setItem('token', response.data.token)



            navigate(location.pathname === '/signin' ? '/home' : location.pathname);
          } catch (error) {
            console.error("API Error:", error);

            if (error.response && error.response.data) {
              alert(error.response.data.message);
            } else {
              alert("An error occurred, please try again");
            }
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form noValidate>
            <MyTextInput
              label="Email"
              id="email"
              name="email"
              type="email"
              placeholder="email@example.com"
            />

            <MyTextInput
              label="Password"
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 p-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors"
            >
              {isSubmitting ? "Loading..." : "Login"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
