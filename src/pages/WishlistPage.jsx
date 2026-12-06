import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import StoreLayout from '../components/StoreLayout';
import { useShop } from '../context/ShopContext';

export default function WishlistPage() {
  const {
    wishlist,
    removeFromWishlist,
    addToCart,
    addAllWishlistToCart,
  } = useShop();
  const [addedId, setAddedId] = useState(null);
  const [allAdded, setAllAdded] = useState(false);
  const navigate = useNavigate();

  const totalValue = wishlist.reduce((sum, item) => sum + Number(item.price || 0), 0);

  const handleAddSingle = (item) => {
    addToCart(item, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  const handleAddAll = () => {
    const ok = addAllWishlistToCart();
    if (!ok) return;
    setAllAdded(true);
    setTimeout(() => setAllAdded(false), 1800);
  };

  return (
    <StoreLayout showSearch={false}>
      <section className="wishlist-page">
        <div className="wishlist-heading">
          <div>
            <h1>My Wishlist</h1>
            <p>
              <span id="itemCount">
                {wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'}
              </span>{' '}
              saved for later
            </p>
          </div>

          <button
            type="button"
            className={`all-cart ${allAdded ? 'added' : ''}`}
            onClick={handleAddAll}
          >
            <i className={`fa-solid ${allAdded ? 'fa-check' : 'fa-cart-shopping'}`}></i>{' '}
            {allAdded ? 'All Added to Cart' : 'Add All to Cart'}
          </button>
        </div>

        {wishlist.length === 0 ? (
          <div className="empty-state-card">
            <i className="fa-regular fa-heart"></i>
            <h2>Your wishlist is empty</h2>
            <p>Tap the heart icon on any product to save it here.</p>
            <Link to="/home" className="primary-action-btn">
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="wishlist-layout">
            <div className="wishlist-grid">
              {wishlist.map((item) => (
                <div className="wishlist-card" key={item.id}>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={() => removeFromWishlist(item.id)}
                    aria-label="Remove from wishlist"
                  >
                    <i className="fa-solid fa-xmark"></i>
                  </button>

                  <img src={item.image} alt={item.name} />

                  <div className="product-info">
                    <h2>{item.name}</h2>
                    <div className="price-row">
                      <strong>₹{Number(item.price).toLocaleString('en-IN')}</strong>
                      {item.oldPrice > 0 && (
                        <span className="old-price">
                          ₹{Number(item.oldPrice).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="wishlist-actions">
                    <button
                      type="button"
                      className={`cart-btn ${addedId === item.id ? 'added' : ''}`}
                      onClick={() => handleAddSingle(item)}
                    >
                      <i
                        className={`fa-solid ${
                          addedId === item.id ? 'fa-check' : 'fa-cart-shopping'
                        }`}
                      ></i>{' '}
                      {addedId === item.id ? 'Added' : 'Add to Cart'}
                    </button>

                    <button
                      type="button"
                      className="details-btn"
                      onClick={() =>
                        navigate(`/item/${item.itemSlug || 'shirt'}`, {
                          state: { product: item },
                        })
                      }
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <aside className="wishlist-summary">
              <h3>Wishlist Summary</h3>
              <div className="summary-row">
                <span>Saved Items</span>
                <strong id="summaryItems">{wishlist.length}</strong>
              </div>
              <div className="summary-row">
                <span>Estimated Total</span>
                <strong>₹{totalValue.toLocaleString('en-IN')}</strong>
              </div>
              <Link to="/cart" className="go-cart-link">
                Go to Cart →
              </Link>
            </aside>
          </div>
        )}
      </section>
    </StoreLayout>
  );
}
