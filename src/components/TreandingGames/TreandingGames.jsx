import React, { useContext } from 'react'
import './TreandingGames.css'
import { FaShoppingCart, FaHeart } from "react-icons/fa"
import img1 from "../../assets/images/trending-01.jpg"
import img2 from "../../assets/images/trending-02.jpg"
import img3 from "../../assets/images/trending-03.jpg"
import img4 from "../../assets/images/trending-04.jpg"
import { cartContext } from '../context/CartContext'
import { wishlistContext } from '../context/WishlistContext'

function TreandingGames() {
  const { addToCart } = useContext(cartContext)
  const { addToWishlist } = useContext(wishlistContext)

  const authData = JSON.parse(localStorage.getItem('auth'))

  const handleAddToCart = (game) => {   
    if (!authData) {
      window.location.href = "/login"
    } else {
      addToCart(game)
    }
  }

  const handleAddToWishlist = (game) => {
    if (!authData) {
      window.location.href = "/login"
    } else {
      addToWishlist(game)
    }
  }

  const games = [
    { title: "Fortnite", genre: 'Action', img: img1, price: 30.0 },
    { title: "Assasin Creed", genre: 'Action', img: img2, price: 20.0 },
    { title: "Battlegrounds", genre: 'Action', img: img3, price: 15.0 },
    { title: "Valorant", genre: 'Action', img: img4, price: 25.0 },
  ]

  return (
    <div className='TreandingGames py-5'>
      <div className="container">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <div>
            <span className="text-muted">Trending</span>
            <h2>Trending Games</h2>
          </div>
          <button className='btn btn-danger'>VIEW ALL</button>
        </div>

        <div className="row">
          {games.map((game, index) => (
            <div className="col-lg-3 col-md-6 mb-4" key={index}>
              <div className="card shadow-sm border-0">
                <div className="position-relative">
                  <img src={game.img} alt={game.title} className="card-img-top" />
                  <span className="badge bg-danger position-absolute top-0 end-0 m-2">20%</span>
                </div>
                <div className="card-body d-flex justify-content-between align-items-center">
                  <div>
                    <span className="text-muted">{game.genre}</span>
                    <h6 className="mb-0">{game.title}</h6>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    <FaShoppingCart
                      className="text-success cursor-pointer"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleAddToCart(game)}
                    />
                    <FaHeart
                      className="text-danger cursor-pointer"
                      style={{ cursor: "pointer" }}
                      onClick={() => handleAddToWishlist(game)}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default TreandingGames
