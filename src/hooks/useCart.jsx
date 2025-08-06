import React, {  useEffect, useState } from "react";
import Swal from "sweetalert2";


function useCart() {

      // ===============cart ----------- // 
    
      let [cart , setCart] = useState([])
      
      function addToCart(pro){
        
        
        const selectedProduct = cart.find((el) => el.title === pro.title) 
        console.log(selectedProduct)
          
          if(! selectedProduct){
    
            Swal.fire({
          title: `The ${pro.title}  has been added to the cart. `,
          icon: "success",
          draggable: true , 
         showConfirmButton: false,
          timer: 1500
          
        
          });
             
            setCart([...cart , {...pro , amount : 1}])
            console.log(cart)
    
    
          }else{
    
                Swal.fire({
          title: `The ${pro.title}  had been already been added to cart . `,
          icon: "info",
          draggable: true , 
         showConfirmButton: true,
        
          
        
          });
             
          }
         
    
      }
    
    
        function deleteFromCart(pro , index){
    
    
         Swal.fire({
      title: `Are you sure delete ${pro.title}` ,
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
      }
      const newArr = cart.filter((el) => {return el.title !== pro.title})
      setCart([...newArr])
    });
    
           
    
    
      }
    
       
      useEffect(()=>{
        
        if(localStorage.getItem('cart') == null){
          setCart([])
        }else{
    
          setCart(JSON.parse(localStorage.getItem('cart')))
        }
    
      } , [])
     
    
      useEffect(()=>{
       
       localStorage.setItem('cart' , JSON.stringify(cart))
     
      } , [cart])


  return {cart , addToCart , deleteFromCart  }
}

export default useCart
