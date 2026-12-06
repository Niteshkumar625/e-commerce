import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function PaymentPage() {
  const { cart, placeOrder, showToast } = useShop();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [editingAddress, setEditingAddress] = useState(false);
  const [address, setAddress] = useState({
    name: 'Rahul Kumar',
    tag: 'HOME',
    line: 'House No. 25, Main Road, Patna, Bihar - 800001',
    phone: '+91 9608370625',
  });
  const [placedOrder, setPlacedOrder] = useState(null);

  const items = cart.length
    ? cart
    : [
        {
          id: 'fallback-1',
          name: 'Premium T-Shirt',
          size: 'L',
          color: 'Black',
          qty: 1,
          price: 799,
          image: '/home_page/image/T_shirt.png',
        },
        {
          id: 'fallback-2',
          name: 'Classic Blue Jeans',
          size: '32',
          color: 'Blue',
          qty: 1,
          price: 1299,
          image: '/home_page/image/jeans.png',
        },
      ];

  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = 50;
  const totalAmount = Math.max(0, subtotal + deliveryFee - discountAmount);

  const applyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (!code) return;
    if (code === 'WELCOME10' || code === 'AADI10') {
      const disc = Math.round(subtotal * 0.1);
      setDiscountAmount(disc);
      showToast(`Coupon ${code} applied! Saved ₹${disc}`);
    } else if (code === 'AADI100') {
      setDiscountAmount(100);
      showToast('Coupon AADI100 applied! Saved ₹100');
    } else {
      showToast('Try coupon WELCOME10 or AADI100');
    }
  };

  const handlePlaceOrder = () => {
    const created = placeOrder({
      address,
      paymentMethod,
      totalAmount,
      items,
    });
    setPlacedOrder(created);
  };

  return (
    <div className="checkout-shell">
      <header className="checkout-header">
        <Link to="/home" className="brand">
          <img src="/home_page/image/Aadi_Shop_Logo.png" alt="Aadi Shop Logo" />
        </Link>

        <div className="secure">
          <i className="fa-solid fa-lock"></i>
          Secure Checkout
        </div>
      </header>

      <main className="checkout-container">
        <section className="checkout-left">
          {/* DELIVERY ADDRESS */}
          <div className="checkout-card">
            <div className="section-title-row">
              <div className="title-icon">
                <i className="fa-solid fa-location-dot"></i>
              </div>
              <div>
                <h2>Delivery Address</h2>
                <p>Where should we deliver your order?</p>
              </div>
            </div>

            {editingAddress ? (
              <div className="address-edit-form">
                <input
                  value={address.name}
                  onChange={(e) => setAddress({ ...address, name: e.target.value })}
                  placeholder="Full Name"
                />
                <input
                  value={address.line}
                  onChange={(e) => setAddress({ ...address, line: e.target.value })}
                  placeholder="Full Address"
                />
                <input
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  placeholder="Phone Number"
                />
                <button
                  type="button"
                  className="change-btn"
                  onClick={() => setEditingAddress(false)}
                >
                  Save Address
                </button>
              </div>
            ) : (
              <div className="address-box">
                <div className="address-top">
                  <strong>{address.name}</strong>
                  <span className="address-tag">{address.tag}</span>
                </div>
                <p>{address.line}</p>
                <span className="phone">
                  <i className="fa-solid fa-phone"></i> {address.phone}
                </span>
                <button
                  type="button"
                  className="change-btn"
                  onClick={() => setEditingAddress(true)}
                >
                  Change Address
                </button>
              </div>
            )}
          </div>

          {/* PRODUCTS */}
          <div className="checkout-card">
            <div className="section-title-row">
              <div className="title-icon">
                <i className="fa-solid fa-bag-shopping"></i>
              </div>
              <div>
                <h2>Your Products</h2>
                <p>{items.length} item(s) in your order</p>
              </div>
            </div>

            {items.map((item) => (
              <div className="checkout-product" key={item.id}>
                <div className="checkout-product-image">
                  <img src={item.image} alt={item.name} />
                </div>
                <div className="checkout-product-info">
                  <h3>{item.name}</h3>
                  <p>
                    Size: {item.size} &nbsp;|&nbsp; Color: {item.color}
                  </p>
                  <span>Qty: {item.qty}</span>
                </div>
                <strong className="price">
                  ₹{(item.price * item.qty).toLocaleString('en-IN')}
                </strong>
              </div>
            ))}
          </div>

          {/* PAYMENT METHOD */}
          <div className="checkout-card">
            <div className="section-title-row">
              <div className="title-icon">
                <i className="fa-solid fa-credit-card"></i>
              </div>
              <div>
                <h2>Payment Method</h2>
                <p>Choose how you want to pay</p>
              </div>
            </div>

            <div className="payment-options">
              {[
                {
                  val: 'upi',
                  title: 'UPI',
                  sub: 'Google Pay, PhonePe, Paytm',
                  icon: 'fa-mobile-screen-button',
                  cls: 'upi',
                },
                {
                  val: 'card',
                  title: 'Credit / Debit Card',
                  sub: 'Visa, Mastercard, RuPay',
                  icon: 'fa-credit-card',
                  cls: 'card-icon',
                },
                {
                  val: 'netbanking',
                  title: 'Net Banking',
                  sub: 'All major banks',
                  icon: 'fa-building-columns',
                  cls: 'bank',
                },
                {
                  val: 'cod',
                  title: 'Cash on Delivery',
                  sub: 'Pay when your order arrives',
                  icon: 'fa-money-bill-wave',
                  cls: 'cod',
                },
              ].map((opt) => (
                <label className="payment-option" key={opt.val}>
                  <input
                    type="radio"
                    name="payment"
                    value={opt.val}
                    checked={paymentMethod === opt.val}
                    onChange={() => setPaymentMethod(opt.val)}
                  />
                  <div className={`payment-icon ${opt.cls}`}>
                    <i className={`fa-solid ${opt.icon}`}></i>
                  </div>
                  <div className="payment-info">
                    <strong>{opt.title}</strong>
                    <span>{opt.sub}</span>
                  </div>
                  <i className="fa-solid fa-chevron-right arrow"></i>
                </label>
              ))}
            </div>

            {paymentMethod === 'upi' && (
              <div className="payment-details">
                <h3>UPI Payment</h3>
                <p>Enter your UPI ID</p>
                <div className="pay-input-box">
                  <i className="fa-solid fa-at"></i>
                  <input type="text" placeholder="example@upi" />
                </div>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="payment-details">
                <h3>Card Payment</h3>
                <p>Enter your card details</p>
                <div className="pay-input-box">
                  <i className="fa-regular fa-credit-card"></i>
                  <input type="text" placeholder="Card Number" />
                </div>
                <div className="two-input">
                  <input type="text" placeholder="MM / YY" />
                  <input type="password" placeholder="CVV" />
                </div>
                <div className="pay-input-box">
                  <i className="fa-solid fa-user"></i>
                  <input type="text" placeholder="Card Holder Name" />
                </div>
              </div>
            )}

            {paymentMethod === 'netbanking' && (
              <div className="payment-details">
                <h3>Net Banking</h3>
                <p>Select your bank</p>
                <select className="bank-select">
                  <option>Select Bank</option>
                  <option>State Bank of India</option>
                  <option>HDFC Bank</option>
                  <option>ICICI Bank</option>
                  <option>Punjab National Bank</option>
                </select>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="cod-message">
                <i className="fa-solid fa-circle-check"></i>
                <div>
                  <strong>Cash on Delivery</strong>
                  <p>Pay when your order is delivered</p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* SUMMARY */}
        <aside className="summary-card">
          <h2>Order Summary</h2>

          <div className="summary-line">
            <span>Subtotal</span>
            <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
          </div>

          <div className="summary-line">
            <span>Delivery Fee</span>
            <strong>₹{deliveryFee}</strong>
          </div>

          <div className="summary-line discount">
            <span>Discount</span>
            <strong>-₹{discountAmount.toLocaleString('en-IN')}</strong>
          </div>

          <div className="coupon">
            <div className="coupon-input">
              <i className="fa-solid fa-tag"></i>
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="Coupon code (WELCOME10)"
              />
            </div>
            <button type="button" onClick={applyCoupon}>
              Apply
            </button>
          </div>

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>₹{totalAmount.toLocaleString('en-IN')}</strong>
          </div>

          <button type="button" className="place-order" onClick={handlePlaceOrder}>
            <span>Place Order</span>
            <i className="fa-solid fa-arrow-right"></i>
          </button>

          <div className="secure-note">
            <i className="fa-solid fa-shield-halved"></i>
            <span>Your payment information is secure</span>
          </div>
        </aside>
      </main>

      {placedOrder && (
        <div className="success-popup show">
          <div className="success-box">
            <div className="success-icon">
              <i className="fa-solid fa-check"></i>
            </div>
            <h2>Order Placed Successfully!</h2>
            <p>Your order has been placed successfully.</p>
            <div className="order-number">
              Order ID: <strong>#{placedOrder.id}</strong>
            </div>
            <button type="button" onClick={() => navigate('/my-orders')}>
              View Order
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
