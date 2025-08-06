import React, { useContext, useMemo } from 'react';
import './Shop.css';
import { FaShoppingCart } from 'react-icons/fa';
import { FaHeart } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { apiContext } from '../context/ApiContext';
import { cartContext } from '../context/CartContext';
import { wishlistContext } from '../context/WishlistContext';




function Shop() {
   
  
  const {games} = useContext(apiContext)
  const {addToCart} = useContext(cartContext)
  const {  addToWishlist } = useContext(wishlistContext)
  // بنضيف السعر مرة واحدة لكل منتج بس
  const gamesWithPrices = useMemo(() => {
    return games.map(game => ({
      ...game,
      price: (Math.random() * (100 - 1) + 1).toFixed(2)
    }));
  }, [games]);

  
  return (
    <div className="Shop">
      <div className="shop_title">
        <b> OUR SHOP </b>
        <span>Home . Our Shop</span>
      </div>

      <div className="container_shop my-5">
        <div className="row gy-5">
          {gamesWithPrices.map(value => (
            <div className="col-lg-3 col-md-6 col-sm-12" key={value.id}>
              <div className="card">
                < Link to={`${value.id}`} className="card-img">
                  <b>20%</b>
                  <img src={value.thumbnail} alt="" />
                </Link>

                <div className="card-boody flex">
                  <div>
                    <span>{value.genre}</span>
                    <b>{value.title.split(" ").slice(0, 4).join(" ")}</b>
                    <b>Price : $ {value.price}</b>
                  </div>
                  <div className='flex'>
                    <FaShoppingCart onClick={()=>{addToCart(value)}} className='addToCart-btn' />
                      
                  </div>
                <div className="wishlist-icon" onClick={() => addToWishlist(value)}>
                <FaHeart />
                </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Shop;
