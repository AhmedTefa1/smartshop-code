import React, { useContext, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../index.css";
import { Authcontext } from "./contextcomponents/Authcontext";

export default function Navbar() {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setusertoken, usertoken } = useContext(Authcontext);

  function handleLogout() {
    localStorage.removeItem("token");
    setusertoken(null);
    navigate("/signin");
  }

  return (
    <nav className="fixed top-0 z-40 w-full bg-white bg-opacity-90 shadow-md px-4 py-1 md:py-2 md:px-5 lg:px-14">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <div className="text-3xl font-bold tracking-wide">
          <NavLink to="/">Navbar</NavLink>
        </div>

        {/* Mobile toggle */}
        <div className="lg:hidden">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-gray-600 w-6 h-6"
          >
            {mobileOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-6 h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop links */}
        {usertoken && (
          <div className="hidden lg:flex lg:items-center lg:space-x-6 w-3/4">
            <div className="flex items-center space-x-6 mx-10">
              <NavLink to="/" className="text-gray-600 hover:text-gray-900">
                Home
              </NavLink>
              <NavLink to="/allproducts" className="text-gray-600 hover:text-gray-900">
                Products
              </NavLink>
              <NavLink to="/brands" className="text-gray-600 hover:text-gray-900">
                Brands
              </NavLink>
              <NavLink to="/cart" className="text-gray-600 hover:text-gray-900">
                Cart
              </NavLink>
            </div>
          </div>
        )}

        {/* Right side */}
        <div className="hidden lg:flex items-center space-x-4">
          <div className="flex space-x-4 mx-6">
            <i className="fa-brands fa-facebook"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-youtube"></i>
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-tiktok"></i>
            <i className="fa-brands fa-linkedin"></i>
          </div>

          {usertoken ? (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-md bg-gray-600 text-white hover:bg-gray-700"
            >
              Logout
            </button>
          ) : (
            <div className="flex items-center space-x-4">
              <NavLink to="/signin" className="text-gray-500 hover:text-gray-900">
                Login
              </NavLink>
              <NavLink
                to="/register"
                className={({ isActive }) =>
                  `px-4 py-2 rounded-md ${
                    isActive
                      ? "bg-blue-500 text-white"
                      : "bg-gray-600 text-white hover:bg-gray-700"
                  }`
                }
              >
                Signup
              </NavLink>
            </div>
          )}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden mt-4 space-y-3">
          {usertoken ? (
            <>
              <NavLink to="/" className="block text-gray-600 hover:text-gray-900">
                Home
              </NavLink>
              <NavLink to="/allproducts" className="block text-gray-600 hover:text-gray-900">
                Products
              </NavLink>
              <NavLink to="/brands" className="block text-gray-600 hover:text-gray-900">
                Brands
              </NavLink>
              <NavLink to="/cart" className="block text-gray-600 hover:text-gray-900">
                Cart
              </NavLink>

              <button
                onClick={handleLogout}
                className="block w-full px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/signin" className="block text-gray-500 hover:text-gray-900">
                Sign in
              </NavLink>
              <NavLink
                to="/register"
                className="block px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
              >
                Sign up
              </NavLink>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
