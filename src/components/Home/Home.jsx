import React from 'react'
import "react-icons" 
import Navbar from '../Navbar/Navbar'
import Header from "../Header/Header"
import TreandingGames from "../TreandingGames/TreandingGames"
import TopGame from "../TopGames/TopGames"
import Category from '../Category/Category'
import Deal from "../Deal/Deal"




function Home({ addToWishlist}) {
  return (
     
  
  
     <>
     
     
     <Header /> 
     <TreandingGames  />
     <TopGame />
     <Category />
     <Deal />

 
  
  
     </>   

  )
}

export default Home
