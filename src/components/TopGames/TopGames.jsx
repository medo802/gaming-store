import React from 'react'
import  "./TopGames.css"
import img1 from "../../assets/images/top-game-01.jpg"
import img2 from "../../assets/images/top-game-02.jpg"
import img3 from "../../assets/images/top-game-03.jpg"
import img4 from "../../assets/images/top-game-04.jpg"
import img5 from "../../assets/images/top-game-05.jpg"
import img6 from "../../assets/images/top-game-06.jpg"
function TopGames() {
  return (
    <div className='TopGames'>
      <div className="treanding_title flex">
        <div>
          <span>TOP GAMES</span>
           <b>Most Played</b>
        </div>
        <button className='btn btn-danger text-center text-light'>VIEW ALL</button>
       </div>


       <div className="container_top_games">
        <div className="row">


          <div className="col-lg-2 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img1} alt="" className='w-100' />
            </div>
            <div className="card-boody flex">
              <span>Adventure</span>
              <b>Assasin Creed</b>
              <button className='btn btn-danger text-light '> EXPLORE </button>
            </div>

            </div>
          </div>

          <div className="col-lg-2 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img2} alt="" className='w-100' />
            </div>
            <div className="card-boody flex">
              <span>Adventure</span>
              <b>Bubg </b>
              <button className='btn btn-danger text-light '> EXPLORE </button>
            </div>

            </div>
          </div>


          <div className="col-lg-2 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img3} alt="" className='w-100' />
            </div>
            <div className="card-boody flex">
              <span>Adventure</span>
              <b>APEX </b>
              <button className='btn btn-danger text-light '> EXPLORE </button>
            </div>

            </div>
          </div>


          <div className="col-lg-2 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img4} alt="" className='w-100' />
            </div>
            <div className="card-boody flex">
              <span>Adventure</span>
              <b>SIMS4</b>
              <button className='btn btn-danger text-light '> EXPLORE </button>
            </div>

            </div>
          </div>


          <div className="col-lg-2 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img5} alt="" className='w-100' />
            </div>
            <div className="card-boody flex">
              <span>Adventure</span>
              <b>Lostark</b>
              <button className='btn btn-danger text-light '> EXPLORE </button>
            </div>

            </div>
          </div>


          <div className="col-lg-2 col-md-6 col-sm-12">
            <div className="card">
            <div className="card-img">
              <img src={img6} alt="" className='w-100' />
            </div>
            <div className="card-boody flex">
              <span>Adventure</span>
              <b>Destiny2</b>
              <button className='btn btn-danger text-light '> EXPLORE </button>
            </div>

            </div>
          </div>
        
         
        </div>
       </div>
    </div>
  )
}

export default TopGames
