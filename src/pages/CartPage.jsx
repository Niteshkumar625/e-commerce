import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StoreLayout from '../components/StoreLayout';
import { useShop } from '../context/ShopContext';

export default function CartPage() {
  const { cart, cartCount, updateCartQty, removeFromCart } = useShop();
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = cart.length > 0 ? 50 : 0;
  const total = subtotal + deliveryFee;

  return (
    <StoreLayout showSearch={false}>
      <section className="cart-page">
        <div className="cart-heading">
          <div>
            <h1>Shopping Cart</h1>
            <p>Review your items before checkout ({cartCount} item{cartCount === 1 ? '' : 's'})</p>
          </div>
          <Link to="/home" className="continue-shopping-btn">
            ← Continue Shopping
          </Link>
        </div>

        {cart.length === 0 ? (
          <div className="empty-state-card">
            <i className="fa-solid fa-cart-shopping"></i>
            <h2>Your cart is empty</h2>
            <p>Explore trending products and add items to your cart.</p>
            <Link to="/home" className="primary-action-btn">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="cart-grid">
            <div className="cart-items-list">
              {cart.map((item) => (
                <div className="cart-card" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>
                      Size: <b>{item.size}</b> &nbsp;|&nbsp; Color: <b>{item.color}</b>
                    </p>
                    <div className="cart-item-price">
                      ₹{Number(item.price).toLocaleString('en-IN')}
                      {item.oldPrice > 0 && (
                        <span>₹{Number(item.oldPrice).toLocaleString('en-IN')}</span>
                      )}
                    </div>
                  </div>

                  <div className="qty-controls">
                    <button type="button" onClick={() => updateCartQty(item.id, -1)}>
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button type="button" onClick={() => updateCartQty(item.id, 1)}>
                      +
                    </button>
                  </div>

                  <div className="cart-item-subtotal">
                    <strong>₹{(item.price * item.qty).toLocaleString('en-IN')}</strong>
                    <button
                      type="button"
                      className="remove-item-btn"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                    >
                      <i className="fa-solid fa-trash"></i> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="summary-row">
                <span>Subtotal</span>
                <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
              </div>
              <div className="summary-row">
                <span>Delivery Fee</span>
                <strong>₹{deliveryFee}</strong>
              </div>
              <div className="summary-total">
                <span>Total Amount</span>
                <strong>₹{total.toLocaleString('en-IN')}</strong>
              </div>

              <button
                type="button"
                className="checkout-btn"
                onClick={() => navigate('/payment')}
              >
                Proceed to Checkout <i className="fa-solid fa-arrow-right"></i>
              </button>
            </aside>
          </div>
        )}
      </section>
    </StoreLayout>
  );
}
