import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Products from './components/Products';
import Services from './components/Services';
import Layout from './components/Layout';
import { Register } from './components/register';
import Signin from './components/Signin';
import Authcontextprovider from './components/contextcomponents/Authcontext';
import Cart from './components/Cart';
import Protectroot from './components/protectroot';
import Protectauth from './components/Protectauth';
import Productdetails from './components/Productdetails';
import Allproducts from './components/Allproducts';
import Brands from './components/Brands';
import BrandProducts from './components/BrandProducts';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Authcontextprovider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="home" element={<Home />} />
              <Route path="signin" element={<Protectauth><Signin /></Protectauth>} />
              <Route path="about" element={<Protectroot><About /></Protectroot>} />
              <Route path="allproducts" element={<Protectroot><Allproducts /></Protectroot>} />
              <Route path="services" element={<Protectroot><Services /></Protectroot>} />
              <Route path="register" element={<Protectauth><Register /></Protectauth>} />
              <Route path="cart" element={<Protectroot><Cart /></Protectroot>} />
              <Route path="brands" element={<Protectroot><Brands /></Protectroot>} />
              <Route path="brand/:id" element={<Protectroot><BrandProducts /></Protectroot>} />
              <Route path="productdetails/:id" element={<Protectroot><Productdetails /></Protectroot>} />
              <Route path="*" element={<div>404 Not Found</div>} />
            </Route>
          </Routes>
        </HashRouter>
        <ToastContainer />
      </Authcontextprovider>
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
}

export default App;
