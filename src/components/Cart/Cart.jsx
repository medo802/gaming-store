import React, { useContext } from 'react'
import img from "../../assets/images/trending-01.jpg"
import { MdRemoveCircle } from "react-icons/md";
import "./Cart.css"
import { cartContext } from '../context/CartContext';
function Cart() {
     
    const {cart ,  deleteFromCart } = useContext(cartContext)

  let totall = 0
  return (
    <div className='container_cart  m-5' style={{flexDirection : "column" , gap : "50px" , padding :"0 60px"}}>
        <div className="cart-title text-center my-5">
           <b className='h1'> Your <span style={{color: 'var(--main-color)'}}>Cart</span> </b>
        </div>
          <div className="container">

        
        <div className="row gy-5 ">

            { cart.length > 0 ?
            
            cart.map((value , index)=>{
  
              totall += value.price * value.amount 
              console.log(totall)
  
              return(
  
            <div className="col-lg-4 col-md-6 col-sm-12" key={index}>
              <div className="card w-75 ">
                <div className="card-img w-100">
                    <img src={value.thumbnail || value.img} alt="" className='w-100' />
                </div>
                <div className="card-boody w-100" style={{flexDirection : "column" , gap : "30px" , padding : '20px'}}>
                  <b style={{fontSize : "20px"}}> {value.title} 1</b>
                  <b> price : ${value.price} </b>
                     
                     <div className="btns">
                       <button className='btn btn-success text-light'> buy now</button>
                         <MdRemoveCircle className='fs-3 text-danger addToCart-btn' onClick={()=>{deleteFromCart(value , index )}}/>
                     </div>
                   
                </div>
              </div>
            </div>
              )
            })
            :
        <p className="empty-cart fs-2 text-danger ">Your cart is empty</p>

            }



          <div className="cart-total text-center ">
           <h3>Total: ${totall.toFixed(2)}</h3>
          </div>

         

       
       
        
         
        </div>


        </div>
    </div>
  )
}

export default Cart
