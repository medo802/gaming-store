import React, { useContext, useEffect, useState } from "react";
import { createContext } from "react";
import Swal from "sweetalert2";
import useCart from "../../hooks/useCart";


export const cartContext = createContext()
export const CartContextProvider = (props) => {
       

    const {cart , addToCart , deleteFromCart  } = useCart()
    
    

    return (
         
        <cartContext.Provider value={{cart , addToCart , deleteFromCart  }}>

            {props.children}

        </cartContext.Provider>
     
    )

}