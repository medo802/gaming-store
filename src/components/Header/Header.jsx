import React from 'react'
import  "./Header.css"
import img from "../../assets/images/banner-image.jpg"
import img2 from "../../assets/images/featured-01.png"
import img3 from "../../assets/images/featured-02.png"
import img4 from "../../assets/images/featured-03.png"
import img5 from "../../assets/images/featured-04.png"

function Header() {
  return (
    <div className='Header'>

      <div className="row">

        <div className="col-lg-5 col-md-12 col-sm-12">
          <span>Welcome to Lugx</span>
          <b>BEST <span>GAMING</span> SITE EVER ! </b>
          <p>Join the ultimate gaming experience with GameVerse. Built for gamers, by gamers.</p>
          <div className="input-wrapper">
          <input type="text" placeholder="Type something..." />
          <button>Search</button>
        </div>

        
        </div>

        <div className="col-lg-5 col-md-12 col-sm-12">
           <div className='container_img'>
                   <span>22$</span>
             <img src={img} alt="" />
                   
                  <b>
                 40%
               </b>
           </div>
        </div>
      </div>



       <div className="down_header flex ">

         

         
          
            <div className='card_header col-lg-3 col-md-6 col-sm-12'>
              <div className="card-img">
                <img src={img2} alt="" />
              </div>
               <b>free storage</b>
            
          </div>
            <div className='card_header col-lg-3 col-md-6 col-sm-12'>
              <div className="card-img">
                <img src={img3} alt="" />
              </div>
               <b>User More</b>
            
          </div>
            <div className='card_header col-lg-3 col-md-6 col-sm-12'>
              <div className="card-img">
                <img src={img4} alt="" />
              </div>
               <b>reply ready </b>
            
          </div>
            <div className='card_header col-lg-3 col-md-6 col-sm-12'>
              <div className="card-img">
                <img src={img5} alt="" />
              </div>
               <b>Easy layout</b>
            
          </div>

          
       </div>
        
    </div>
  )
}

export default Header
