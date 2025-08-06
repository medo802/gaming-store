import React from 'react'
import Lottie from 'lottie-react'
import errorPage  from "../Error 404.json" 
import loadingPage from "../../LottieFiles/Loading.json"


function LottieHandler({type , text}) {
  return (
      
    <div className='vh-100 flex flex-column'>
          {type === "loading" ? 
          
           <>
             
                <Lottie animationData={loadingPage} />
                <p className='text-primary h3'> {text} </p>
           
           </>
           
          : 
            <>
            
            <Lottie animationData={errorPage} />
            
            <p className='text-danger h3'> {text} </p>
             
            </>
          
        }
    </div>
  )
}

export default LottieHandler
