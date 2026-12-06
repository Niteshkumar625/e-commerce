import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function ProductDashboardPage() {
  const { customProducts, addCustomProduct, deleteCustomProduct } = useShop();
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [oldPrice, setOldPrice] = useState('');
  const [category, setCategory] = useState('');
  const [image, setImage] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const numericPrice = Number(price);
    const numericOld = oldPrice ? Number(oldPrice) : null;

    if (!name.trim() || !category || !image.trim() || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      setMessage('Please enter valid product details.');
      return;
    }

    if (numericOld !== null && (!Number.isFinite(numericOld) || numericOld < 0)) {
      setMessage('Old price valid enter karo.');
      return;
    }

    addCustomProduct({
      name: name.trim(),
      price: numericPrice,
      oldPrice: numericOld,
      category,
      image: image.trim(),
    });

    setName('');
    setPrice('');
    setOldPrice('');
    setCategory('');
    setImage('');
    setMessage('Product successfully added!');
  };

  return (
    <div className="dashboard-shell">
      <header className="dashboard-header">
        <span>AADI SHOP — Product Dashboard</span>
        <Link to="/home" className="dashboard-home-link">
          ← Back to Home
        </Link>
      </header>

      <main className="dashboard-main">
        <section className="dashboard-panel">
          <h2>Add New Product</h2>
          <form onSubmit={handleSubmit}>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Product Name"
              required
            />
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="Selling Price (₹)"
              required
            />
            <input
              type="number"
              min="0"
              step="0.01"
              value={oldPrice}
              onChange={(e) => setOldPrice(e.target.value)}
              placeholder="Old Price (optional)"
            />
            <select value={category} onChange={(e) => setCategory(e.target.value)} required>
              <option value="">Select Category</option>
              <option>Men</option>
              <option>Women</option>
              <option>Kids</option>
              <option>Electronics</option>
              <option>Accessories</option>
              <option>Jewellery</option>
              <option>Other</option>
            </select>
            <input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Image path, e.g. /home_page/image/jeans.png"
              required
            />
            <button type="submit">+ Add Product</button>
          </form>
          {message && (
            <p className="dashboard-msg" role="status">
              {message}
            </p>
          )}
        </section>

        <section className="dashboard-panel">
          <h2>Added Products ({customProducts.length})</h2>
          {customProducts.length === 0 ? (
            <p>Abhi koi product add nahi hua hai.</p>
          ) : (
            customProducts.map((product) => (
              <div className="dashboard-product-row" key={product.id}>
                <img
                  src={product.image}
                  alt={product.name}
                  onError={(e) => {
                    e.currentTarget.src = '/home_page/image/shirt2.png';
                  }}
                />
                <div className="details">
                  <strong>{product.name}</strong>
                  <p>
                    ₹{product.price} | {product.category}
                  </p>
                </div>
                <button
                  type="button"
                  className="delete"
                  onClick={() => {
                    deleteCustomProduct(product.id);
                    setMessage('Product deleted.');
                  }}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </section>

        <div className="dashboard-actions">
          <Link to="/home" className="dashboard-btn-link">
            View Home Page
          </Link>
          <Link to="/products/salwar-suits" className="dashboard-btn-link secondary">
            View Dynamic Store Grid
          </Link>
        </div>
      </main>
    </div>
  );
}
