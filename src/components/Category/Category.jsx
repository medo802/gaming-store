import React from 'react'
import  "./Category.css"
import img1 from "../../assets/images/categories-01.jpg"
import img2 from "../../assets/images/categories-02.jpg"
import img3 from "../../assets/images/categories-03.jpg"
import img4 from "../../assets/images/categories-04.jpg"
function Category() {
  return (
    <div className='Category'>
      <div className="category_title">
          <span>Categories</span>
          <b>Top Categories</b>
      </div>

      <div className="container_category">
        <div className="row">
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img1} alt="" className='card-img w-100' />
            </div>
             <div className="card-boody">
               <b> Action </b>
             </div>
             </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img2} alt="" className='card-img w-100' />
            </div>
             <div className="card-boody">
               <b> Action </b>
             </div>
             </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img3} alt="" className='card-img w-100' />
            </div>
             <div className="card-boody">
               <b> Action </b>
             </div>
             </div>
          </div>
          <div className="col-lg-3 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img4} alt="" className='card-img w-100' />
            </div>
             <div className="card-boody">
               <b> Action </b>
             </div>
             </div>
          </div>

        </div>
      </div>


    </div>
  )
}

export default Category
