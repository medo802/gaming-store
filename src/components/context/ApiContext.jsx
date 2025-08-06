import { createContext } from "react";
import axios from "axios";
import useApi from "../../hooks/useApi";

export const apiContext = createContext()
export const ApiContextProvider = (props) =>{

      
    const {games , getGames } = useApi()
 

    return(

        <apiContext.Provider value={{games , getGames }}>
  
         {props.children}

        </apiContext.Provider>
    )

}