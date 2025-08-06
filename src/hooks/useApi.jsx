import React, { useEffect, useState } from "react";
import axios from "axios";
import { createContext } from "react";

function useApi() {
       let gamesUrl = "/api/games"
      let [games , setGames] = useState([]) 
       
    
      async function getGames(){
    
        let {data} = await axios.get("/api/api/games")
    
    
        setGames(data)
      }
    
    
    
      useEffect(()=>{
        getGames()
      } , [])
  return {games , getGames }
}

export default useApi
