import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

export default function Layout() {
  return (
    <>
    <Navbar />
    <br />
    <div className='py-10 my-5'>
      <Outlet />
    </div>
    
    <Footer />
    </>
  )
}
