import React, { useState } from 'react'
import './Products.css'

const initialProducts = [
  {
    id: 1,
    image: 'https://via.placeholder.com/50',
    title: 'Set për Meshkuj Nike Rivalry Tracksuit',
    sku: '2365478965321239',
    price: '$19.99',
    quantity: 2312,
    active: true,
  },
  {
    id: 2,
    image: 'https://via.placeholder.com/50',
    title: 'Shorce per meshkuj MARTES',
    sku: '6598745632145654',
    price: '$100.29',
    quantity: 121,
    active: true,
  },
  {
    id: 3,
    image: 'https://via.placeholder.com/50',
    title: 'Maice per Meshkuj GIOVANNI FERRINI',
    sku: '6598745632145654',
    price: '$19.99',
    quantity: 321,
    active: true,
  },
  {
    id: 4,
    image: 'https://via.placeholder.com/50',
    title: 'XHAKETË E HOLLË M ZNE WNDBRKR',
    sku: '6598745632145654',
    price: '$10',
    quantity: 10,
    active: true,
  },
  {
    id: 5,
    image: 'https://via.placeholder.com/50',
    title: 'Set për Meshkuj Nike Rivalry Tracksuit',
    sku: '6598745632145654',
    price: '$89.99',
    quantity: 1,
    active: true,
  },
]

const Products = () => {
  const [products, setProducts] = useState(initialProducts)
  const [showForm, setShowForm] = useState(false)
  const [newProduct, setNewProduct] = useState({
    image: '',
    title: '',
    sku: '',
    price: '',
    quantity: '',
    active: false,
  })

  const toggleForm = () => {
    setShowForm(!showForm)
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setNewProduct((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const handleAddProduct = (e) => {
    e.preventDefault()
    const productToAdd = {
      ...newProduct,
      id: products.length + 1,
      quantity: Number(newProduct.quantity),
      active: newProduct.active,
    }
    setProducts((prev) => [...prev, productToAdd])
    setNewProduct({
      image: '',
      title: '',
      sku: '',
      price: '',
      quantity: '',
      active: false,
    })
    setShowForm(false)
  }
  

  

  return (
    <>


    <div className="products-page">
      <button className="new-product-btn" onClick={toggleForm}>
        New Product +
      </button>
      <input
        type="text"
        placeholder="Search product"
        className="search-product-input"
      />
      

      {showForm && (
        <form className="product-form" onSubmit={handleAddProduct}>
          <div className="form-group">
            <label>Image URL:</label>
            <input
              type="text"
              name="image"
              value={newProduct.image}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Title:</label>
            <input
              type="text"
              name="title"
              value={newProduct.title}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>SKU:</label>
            <input
              type="text"
              name="sku"
              value={newProduct.sku}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Price:</label>
            <input
              type="text"
              name="price"
              value={newProduct.price}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Quantity:</label>
            <input
              type="number"
              name="quantity"
              value={newProduct.quantity}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group checkbox-group">
            <label>Active:</label>
            <input
              type="checkbox"
              name="active"
              checked={newProduct.active}
              onChange={handleInputChange}
            />
          </div>
          <div className="form-buttons">
            <button type="submit" className="add-btn">Add Product</button>
            <button type="button" className="cancel-btn" onClick={toggleForm}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <table className="products-table">
        <thead>
          <tr>
            <th>
              <input type="checkbox" />
            </th>
            <th>Image</th>
            <th>Title</th>
            <th>SKU</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Active</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <input type="checkbox" />
              </td>
              <td>
                <img src={product.image} alt={product.title} width="50" />
              </td>
              <td>{product.title}</td>
              <td>{product.sku}</td>
              <td>{product.price}</td>
              <td>{product.quantity}</td>
              <td>{product.active ? 'Yes' : 'No'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  )
}

export default Products
