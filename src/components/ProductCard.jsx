import React from 'react'

const ProductCard = ({ product }) => {
  return (
    <div className="col-lg-3 col-md-4 col-sm-6 mb-4">
      <div className="card h-100 shadow-sm p-3">

        <img
          src={product.image}
          className="card-img-top"
          alt={product.title}
          style={{ height: '200px', objectFit: 'contain' }}
        />

        <div className="card-body">
          <h6>{product.title}</h6>

          <h5 className="text-success">${product.price}</h5>

          <p className="text-muted">{product.category}</p>

          <button className="btn btn-dark w-100">
            Add to Cart
          </button>
        </div>

      </div>
    </div>
  )
}

export default ProductCard