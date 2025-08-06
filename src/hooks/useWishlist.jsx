import React, {  useEffect, useState } from 'react'
import Swal from 'sweetalert2'

function useWishlist() {

    
          // ------------------wishlist----------// 
    
    
    
      let [wishlist , setWishList] = useState([])
       
    
      function addToWishlist(pro){
          
        const selectedProduct = wishlist.find((el) => el.title === pro.title) 
        
          
        if(! selectedProduct){
          Swal.fire({
        title:  `the <span className="text-primary"> ${pro.title.split(" ").slice(0 , 4).join(" ")} </span> has been success add to wishList`,
        icon: "success",
        draggable: true , 
        showConfirmButton : false , 
        timer : 1500
        
      });
            
          setWishList([...wishlist , pro])
          console.log(wishlist)
          
        }else{
           
                Swal.fire({
        title:  `the <span className="text-primary"> ${pro.title.split(" ").slice(0 , 4).join(" ")} </span> had been added  to wishList`,
        icon: "info",
        draggable: true , 
        showConfirmButton : false , 
        timer : 1500
        
      });
    
        }
       
      
      }
    
    
      function deleteFromWishlist(pro , index){
    
    
        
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
      const newArr = wishlist.filter((el) => {return el.title !== pro.title})
      setWishList([...newArr])
    
    });
      
    
    
      }
    
    
    
         
      useEffect(()=>{
        
        if(localStorage.getItem('wishlist') == null){
          wishlist([])
        }else{
    
          setWishList(JSON.parse(localStorage.getItem('wishlist')))
        }
    
      } , [])
     
    
      useEffect(()=>{
       
       localStorage.setItem('wishlist' , JSON.stringify(wishlist))
     
      } , [wishlist])
    
 

  return {wishlist, addToWishlist , deleteFromWishlist }
}

export default useWishlist
