import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function ProductCard({ product, linkTo }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const [justAdded, setJustAdded] = useState(false);

  const wishlisted = isWishlisted(product.id) || isWishlisted(product.name);
  const targetRoute =
    linkTo ||
    product.categoryRoute ||
    (product.itemSlug ? `/item/${product.itemSlug}` : '/item/shirt');

  const handleAdd = () => {
    addToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div className="product">
      <div className="product-image">
        <Link to={targetRoute}>
          <img src={product.image} alt={product.name} loading="lazy" />
        </Link>
        {product.discount && <div className="discount">{product.discount}</div>}
        <button
          type="button"
          className={`wishlist ${wishlisted ? 'active' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label="Toggle wishlist"
        >
          <i className={wishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
        </button>
      </div>

      <Link to={targetRoute} className="product-title-link">
        <h3>{product.name}</h3>
      </Link>

      <div className="price">
        ₹{Number(product.price).toLocaleString('en-IN')}{' '}
        {product.oldPrice > 0 && (
          <span className="old-price">
            ₹{Number(product.oldPrice).toLocaleString('en-IN')}
          </span>
        )}
      </div>

      <div className="rating">
        ★ {product.rating || 4.5} <span>({product.reviews || '120'})</span>
      </div>

      <button
        type="button"
        className={`cart-btn ${justAdded ? 'added' : ''}`}
        onClick={handleAdd}
      >
        {justAdded ? 'Added ✓' : 'Add to Cart'}
      </button>
    </div>
  );
}
