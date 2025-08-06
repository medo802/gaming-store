// ProductDetails.jsx
import React, { useEffect, useState } from 'react';
import './ProductDetails.css';

import { useParams } from 'react-router-dom';
import axios from 'axios';

function ProductDetails() {


       let { id } = useParams();
  let [details, setdetails] = useState({});

  async function getData() {
    let { data } = await axios.get(`/api/api/game?id=${id}`);
    setdetails(data);
  }

  useEffect(() => {
    getData();
  }, []);
 

  return (
    <section className="product-details">
      <div className="container">
        <div className="product-wrapper">
          <div className="product-image">
            <img src={details.thumbnail} alt="Product" />
          </div>
          <div className="product-content">
            <h4 className="category">{details.genre}</h4>
            <h2 className="title">{details.title}</h2>
            <p className="description">
              {details.short_description}
            </p>
            <ul className="extra-info">
              <li><strong>Genre:</strong> {details.genre}</li>
              <li><strong>Platform:</strong> {details.platform}</li>
              <li><strong>Release Date:</strong> {details.release_date}</li>
              <li><strong>developer: {details.developer}</strong> Yes</li>
            </ul>
         
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;






















