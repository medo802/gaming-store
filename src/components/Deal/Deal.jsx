import React from 'react'
import  "./Deal.css"
function Deal() {
  return (
       <div className="container_deal">
            
            <div className="row">

              <div className="col-lg-6 col-md-12 col-sm-12">
                 <div className="card">
                <span>Our Shop</span>
                   
                   <b>Go Pre-Order Buy & Get Best Prices For You!</b>

                   <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis architecto ipsa aliquam veritatis doloribus pariatur recusandae adipisci officia repudiandae obcaecati rerum numquam debitis, praesentium voluptatibus magnam ea molestias cum consequatur.</p>

                   <button className='btn btn-danger text-light'> SHOP NOW </button>

                 </div>
              
               </div>
              <div className="col-lg-6 col-md-12 col-sm-12">
                 <div className="card">
                <span>NEWSLETTER</span>
                   
                   <b>Get Up To $100 Off Just Buy Subscribe Newsletter!</b>
                       
                       <div>
                         <input type="text" placeholder='your email' />
                         <button className='btn btn-danger text-light'> subscribe Now </button>
                       </div>

                 

                 </div>
              
               </div>
              

            </div>

       </div>
  )
}

export default Deal
