import React from "react";
import { Formik, Form, useField } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";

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
        className={`w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          meta.touched && meta.error ? "border-red-500" : "border-gray-300"
        }`}
      />
      {meta.touched && meta.error ? (
        <div className="text-red-500 text-sm mt-1">{meta.error}</div>
      ) : null}
    </div>
  );
}

export function Register() {
  const navigate = useNavigate();
  return (
    <div className="max-w-md mx-auto mt-10 p-6 border border-gray-200 rounded-lg shadow-md">
      <h1 className="text-center text-2xl font-bold mb-6">Register</h1>

      <Formik
        initialValues={{
          name: "",
          email: "",
          password: "",
          rePassword: "",
          phone: "",
        }}
        validationSchema={Yup.object({
          name: Yup.string().required("Required"),
          email: Yup.string().email("Invalid email").required("Required"),
          password: Yup.string().required("Required"),
          rePassword: Yup.string()
            .oneOf([Yup.ref("password")], "Passwords must match")
            .required("Required"),
          phone: Yup.string()
            .matches(/^\d{11}$/, "Phone number must be 11 digits")
            .required("Required"),
        })}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          
          try {
            const response = await axios.post(
              "https://ecommerce.routemisr.com/api/v1/auth/signup",
              values
            );
            console.log("Response data:", response.data);
            navigate('/signin');
          } catch (error) {
            console.error("Error from API:", error.response);
            if (error.response && error.response.data) {
              alert(error.response.data.message );
            } else {
              alert("حدث خطأ، حاول مرة أخرى");
            }
          } finally {
            setSubmitting(false);
          }
        }}
      >
        {({ isSubmitting }) => (
          <Form noValidate>
            <MyTextInput
              label="Name"
              id="name"
              name="name"
              type="text"
              placeholder="name..."
              autoComplete="name"
            />
            <MyTextInput
              label="Email"
              id="email"
              name="email"
              type="email"
              placeholder="email@example.com"
              autoComplete="email"
            />
            <MyTextInput
              label="Password"
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
            />
            <MyTextInput
              label="Confirm Password"
              id="rePassword"
              name="rePassword"
              type="password"
              placeholder="••••••••"
              autoComplete="new-password"
            />
            <MyTextInput
              label="Phone"
              id="phone"
              name="phone"
              type="text"
              placeholder="010xxxxxxxxx"
              autoComplete="tel"
            />

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full mt-4 p-3 bg-blue-600 text-white font-bold rounded-md hover:bg-blue-700 transition-colors"
            >
              {isSubmitting ? "Sending..." : "Register"}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
