import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'

const Products = () => {

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data)
        setLoading(false)
      })
      .catch((error) => {
        console.log(error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return <h3 className="text-center mt-5">Loading...</h3>
  }

  return (
    <div className="container mt-5" id="products">
      <h2 className="text-center mb-4">Our Products</h2>

      <div className="row">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </div>
  )
}

export default Products