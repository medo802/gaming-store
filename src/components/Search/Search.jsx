import React, { useContext, useEffect, useState } from 'react'
import './Search.css'
import { useNavigate } from 'react-router-dom' // <-- استدعاء useNavigate
import { apiContext } from '../context/ApiContext'

function Search() {
    

    const {games} = useContext(apiContext)

  const [searchName, setSearchName] = useState('')
  const [searchCategory, setSearchCategory] = useState('')
  const [products, setProducts] = useState([])
  const [filteredProducts, setFilteredProducts] = useState([])

  const navigate = useNavigate(); // <-- خطوة مهمة

  useEffect(() => {
    setProducts(games)
    setFilteredProducts(games)
  }, [games])

  useEffect(() => {
    let result = products.filter((pro) =>
      pro.title.toLowerCase().includes(searchName.toLowerCase()) &&
      pro.genre.toLowerCase().includes(searchCategory.toLowerCase())
    )

    setFilteredProducts(result)
  }, [searchName, searchCategory, products])

  // لما المستخدم يضغط على المنتج
  const handleProductClick = (id) => {
    navigate(`/shop/${id}`)
  }

  return (
    <section className="search-section py-5">
      <div className="container">
        {/* Search Form */}
        <form className="search-form mb-4" onSubmit={(e) => e.preventDefault()}>
          <div className="row g-3">
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Search by product name..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
              />
            </div>
            <div className="col-md-5">
              <input
                type="text"
                className="form-control"
                placeholder="Search by category..."
                value={searchCategory}
                onChange={(e) => setSearchCategory(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-primary w-100">Search</button>
            </div>
          </div>
        </form>

        {/* Cards Section */}
        <div className="row gy-5">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                className="col-md-3 mb-4"
                key={product.id}
                onClick={() => handleProductClick(product.id)} // <-- لما تدوس على الكارت
                style={{ cursor: "pointer" }}
              >
                <div className="card h-100">
                  <img
                    src={product.thumbnail}
                    className="card-img-top"
                    alt={product.title}
                    style={{ height: '200px', objectFit: 'cover' }}
                  />
                  <div className="card-body">
                    <h6 className="card-title">{product.title}</h6>
                    <p className="card-text">{product.genre}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No products found.</p>
          )}
        </div>
      </div>
    </section>
  )
}

export default Search
