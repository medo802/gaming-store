import React, { useContext } from 'react'
import img from "../../assets/images/trending-01.jpg"
import { MdRemoveCircle } from "react-icons/md";
import "./Wishlist.css"
import { cartContext } from '../context/CartContext';
import { wishlistContext } from '../context/WishlistContext';
function Wishlist() {
    
  const {addToCart} = useContext(cartContext)
  const {wishlist , deleteFromWishlist } = useContext(wishlistContext)
   
  return (
    <div className='container_Wishlist  m-5' style={{flexDirection : "column" , gap : "50px" , padding :"0 60px"}}>
        <div className="Wishlist-title text-center my-5">
           <b className='h1'> Your <span style={{color: 'var(--main-color)'}}>Wishlist</span> </b>
        </div>
          <div className="container">

        
        <div className="row gy-5 ">
           
           {wishlist.length > 0 ? 
           
          
          
           wishlist.map((value , index) => {
            
            return(
 
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="card w-75 ">
                <div className="card-img w-100">
                    <img src={value.img || value.thumbnail} alt="" className='w-100' />
                </div>
                <div className="card-boody w-100" style={{flexDirection : "column" , gap : "30px" , padding : '20px'}}>
                  <b style={{fontSize : "20px"}}> {value.title.split(" ").slice(0 ,4).join(" ")}  </b>
                  <b> price : ${value.price}  </b>
                     
                     <div className="btns">
                       <button className='btn btn-success text-light' onClick={()=>{addToCart(value)}}> Add to cart</button>
                         <MdRemoveCircle className='fs-3 text-danger addToWishlist-btn' onClick={()=>{deleteFromWishlist(value , index)}}/>
                     </div>
                   
                </div>
              </div>
            </div>
 
            )
   
           })
            
           :



           <p className="empty-Wishlist fs-2 text-danger ">Your Wishlist is empty</p>
          
          
          }
           
     
              

        



          <div className="Wishlist-total text-center ">
           <h3>Total: $0.0</h3>
          </div>

         

       
       
        
         
        </div>


        </div>
    </div>
  )
}

export default Wishlist
