import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import itemDetails from '../data/itemDetails.json';

export default function ProductDetailPage() {
  const { itemSlug } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, cartCount, wishlistCount } = useShop();

  const baseDetail = itemDetails[itemSlug] || itemDetails.shirt;
  const passedProduct = location.state?.product;

  const title = passedProduct?.name || baseDetail.title;
  const price = passedProduct?.price || baseDetail.price;
  const oldPrice = passedProduct?.oldPrice || baseDetail.oldPrice;
  const discount = passedProduct?.discount || baseDetail.discount;
  const rating = passedProduct?.rating || baseDetail.rating;
  const initialImage = passedProduct?.image || baseDetail.gallery[0];

  const [mainImage, setMainImage] = useState(initialImage);
  const [selectedSize, setSelectedSize] = useState(baseDetail.sizes[1] || baseDetail.sizes[0]);
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [pincode, setPincode] = useState('');
  const [deliveryStatus, setDeliveryStatus] = useState({
    text: '🚚 Free delivery available',
    color: '#2e7d32',
  });

  useEffect(() => {
    setMainImage(passedProduct?.image || baseDetail.gallery[0]);
    setSelectedSize(baseDetail.sizes[1] || baseDetail.sizes[0]);
    setQuantity(1);
    setSelectedColorIndex(0);
  }, [itemSlug, passedProduct, baseDetail]);

  const checkPincode = () => {
    if (pincode.length !== 6 || isNaN(Number(pincode))) {
      setDeliveryStatus({
        text: '❌ Please enter a valid 6-digit pincode.',
        color: '#d32f2f',
      });
      return;
    }
    setDeliveryStatus({
      text: '✓ Delivery available at your location. Expected in 3-5 days.',
      color: '#2e7d32',
    });
  };

  const productPayload = {
    id: passedProduct?.id || `item-${itemSlug}`,
    name: title,
    price,
    oldPrice,
    discount,
    rating,
    reviews: baseDetail.reviewsCount,
    image: mainImage,
    itemSlug,
  };

  const wishlisted = isWishlisted(productPayload.id) || isWishlisted(title);

  const handleAddToCart = () => {
    addToCart(productPayload, quantity, {
      size: selectedSize,
      color: `Variant ${selectedColorIndex + 1}`,
    });
  };

  const handleBuyNow = () => {
    addToCart(productPayload, quantity, {
      size: selectedSize,
      color: `Variant ${selectedColorIndex + 1}`,
    });
    navigate('/payment');
  };

  return (
    <div className="item-shell">
      <header className="item-header">
        <Link to="/home" className="item-logo">
          AADI <span>SHOP</span>
        </Link>

        <div className="item-breadcrumb">
          <Link to="/home">Home</Link> /{' '}
          <Link to={baseDetail.backRoute}>Collection</Link> / <span>{title}</span>
        </div>

        <div className="item-header-actions">
          <Link to="/wishlist" className="item-nav-icon">
            <i className="fa-regular fa-heart"></i>
            <span>{wishlistCount}</span>
          </Link>
          <Link to="/cart" className="item-nav-icon">
            <i className="fa-solid fa-cart-shopping"></i>
            <span>{cartCount}</span>
          </Link>
        </div>
      </header>

      <div className="item-container">
        <div className="item-left">
          <div className="small-images">
            {baseDetail.gallery.map((img, i) => (
              <img
                key={i}
                src={img}
                alt={`${title} view ${i + 1}`}
                className={mainImage === img ? 'active' : ''}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>

          <div className="main-image-box">
            <img src={mainImage} alt={title} />
            <button
              type="button"
              className={`item-wish-btn ${wishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(productPayload)}
              aria-label="Toggle wishlist"
            >
              <i className={wishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
            </button>
          </div>
        </div>

        <div className="item-right">
          <div className="item-brand">{baseDetail.brand}</div>
          <h1>{title}</h1>

          <div className="item-price-row">
            <span className="price">₹{Number(price).toLocaleString('en-IN')}</span>
            <span className="old-price">₹{Number(oldPrice).toLocaleString('en-IN')}</span>
            <span className="discount">{discount}</span>
          </div>

          <p className="offer">₹40 extra discount on this product</p>
          <p className="item-rating">
            ⭐ {rating} <span>({baseDetail.reviewsCount} Reviews)</span>
          </p>

          {baseDetail.colorVariants.length > 0 && (
            <div className="color-section">
              <div className="color-title">Select Variant</div>
              <div className="color-images">
                {baseDetail.colorVariants.map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`Color ${idx + 1}`}
                    className={selectedColorIndex === idx ? 'active' : ''}
                    onClick={() => {
                      setSelectedColorIndex(idx);
                      setMainImage(img);
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="size-section">
            <h3>Select Size</h3>
            <div className="sizes">
              {baseDetail.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  className={selectedSize === sz ? 'active' : ''}
                  onClick={() => setSelectedSize(sz)}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="quantity-section">
            <h3>Quantity</h3>
            <div className="quantity-box">
              <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                −
              </button>
              <span>{quantity}</span>
              <button type="button" onClick={() => setQuantity((q) => Math.min(10, q + 1))}>
                +
              </button>
            </div>
          </div>

          <div className="delivery-box">
            <h3>Delivery Details</h3>
            <div className="delivery-input-row">
              <input
                type="text"
                maxLength={6}
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                placeholder="Enter Pincode"
              />
              <button type="button" onClick={checkPincode}>
                Check
              </button>
            </div>
            <p style={{ color: deliveryStatus.color }}>{deliveryStatus.text}</p>
            <p>📦 Delivery by 20 Sep</p>
          </div>

          <div className="highlights">
            <h3>Product Highlights</h3>
            <div className="highlight-grid">
              {baseDetail.highlights.map((h, i) => (
                <div key={i}>
                  <span>{h.label}</span>
                  <b>{h.value}</b>
                </div>
              ))}
            </div>
          </div>

          <div className="product-buttons">
            <button type="button" className="add-cart" onClick={handleAddToCart}>
              <i className="fa-solid fa-cart-shopping"></i> Add to Cart
            </button>
            <button type="button" className="buy-now" onClick={handleBuyNow}>
              <i className="fa-solid fa-bolt"></i> Buy Now
            </button>
          </div>
        </div>
      </div>

      {baseDetail.similar.length > 0 && (
        <section className="similar-section">
          <h2>Similar Products</h2>
          <div className="similar-grid">
            {baseDetail.similar.map((sim) => (
              <div className="similar-card" key={sim.id}>
                <img
                  src={sim.image}
                  alt={sim.name}
                  onClick={() => setMainImage(sim.image)}
                />
                <h3>{sim.name}</h3>
                <div className="price">
                  ₹{sim.price} <span className="old-price">₹{sim.oldPrice}</span>
                </div>
                <button
                  type="button"
                  className="cart-btn"
                  onClick={() => addToCart(sim, 1)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
