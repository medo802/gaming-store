import React, { useContext, useState } from 'react';
import './Navbar.css';
import img from "../../assets/images/logo.png";
import { FaHeart } from "react-icons/fa";
import { FaShoppingCart } from "react-icons/fa";
import { IoSearch } from "react-icons/io5";
import { Link } from "react-router-dom";
import { FaBagShopping } from "react-icons/fa6";
import { cartContext } from '../context/CartContext';
import { wishlistContext } from '../context/WishlistContext';
import { IoCall } from "react-icons/io5";
import { FaHome } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cart } = useContext(cartContext);
  const { wishlist } = useContext(wishlistContext);

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light px-3">
      <Link className="navbar-brand" to={"/"}>
        <img src={img} alt="Logo" />
      </Link>

      {/* Toggle Button */}
      <button
        className="navbar-toggler"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      {/* Collapse Menu */}
      <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>
        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">

          <li className="nav-item">
            <Link to={""} className="nav-link"> <FaHome/>  Home</Link>
          </li>

          <li className="nav-item">
            <Link to={"shop"} className="nav-link"><FaBagShopping /> Our Shop</Link>
          </li>

          <li className="nav-item">
            <Link to={"contact"} className="nav-link"> < IoCall /> Contact Us</Link>
          </li>

          <li className="nav-item">
            <Link to={"search"} className="nav-link"><IoSearch /> Search</Link>
          </li>

          <li className="nav-item">
            <Link to={"wishlist"} className="nav-link">
              <FaHeart /> <sub>({wishlist.length})</sub>
            </Link>
          </li>

          <li className="nav-item">
            <Link to={'cart'} className="nav-link">
              <FaShoppingCart /> <sub>({cart.length})</sub>
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
