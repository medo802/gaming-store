import React, { lazy, Suspense } from 'react'
import "./index.css"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.min.js"
import "bootstrap/dist/js/bootstrap.bundle.min.js";

import "react-icons" 
// import {BrowserRouter , Routes , Route} from "react-router-dom"
import { createBrowserRouter , RouterProvider } from 'react-router-dom';
import Home from './components/Home/Home'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Shop from './components/Shop/Shop'
import axios from "axios" 
import Cart from './components/Cart/Cart'
import Swal from 'sweetalert2'
import Wishlist from './components/Wishlist/Wishlist';
import ProductDetails from './components/ProductDetails/ProductDetails';
import Search from './components/Search/Search';
import ContactUs from './components/ContactUs/ContactUs';
import Lottio from "lottie-react"
import loadingPage from "../LottieFiles/Loading.json"
import Erorr from './Erorr';
import LottieHandler from '../LottieFiles/LottieHandler/LottieHandler';
import Register from './Auth/Register';
import Login from './Auth/Login';
import ProtectedRouter from './ProtectedRouter';



const Layout = lazy(()=> import('../src/Layout'))


function App() {


    const router = createBrowserRouter([
        
      {
        path : "/" , 
        element :  <Suspense fallback = { <LottieHandler type={'loading'} text = {"Loading please wait"} />} > <Layout />  </Suspense>, 
        children : [
          { index : true , element :  <Home/>} , 
          {path : "shop" , element :  <Shop/> } , 
          {path : "contact" , element : <ContactUs/> } , 
          {path : "search" , element : <Search/> } , 
          {path : "cart" , element : <Cart/>} , 
          {path : "wishlist" , element :   <Wishlist/> } , 
          {path : "register" , element : <Register/>} , 
          {path : "login" , element : <Login/>} , 
        ] , 

        errorElement : <LottieHandler type={"error"} text ={"Something wrong please try again "} />
      }

    ])



  return (
   <>



      


   <RouterProvider router={router} />












     {/* <BrowserRouter>
     <Navbar    />
     <Routes>
      <Route path='/' element ={<Home  />} />
      <Route path='/shop' element ={<Shop    />} />
      <Route path='/cart' element ={<Cart />} />
      <Route path='/wishlist'  element ={<Wishlist   />} />
      <Route path='shop/:id' element ={<ProductDetails  />}  />
      <Route path='search' element={<Search />} />
      <Route path='contact' element={<ContactUs />} />
       
     </Routes>
     <Footer/>

     </BrowserRouter> */}
    
   </>
  )
}

export default App
