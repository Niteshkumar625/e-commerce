import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import categoryProducts from '../data/categoryProducts.json';

export default function CategoryProductsPage() {
  const { categorySlug } = useParams();
  const [search, setSearch] = useState('');
  const [sortBy, setSortBy] = useState('default');
  const [addedId, setAddedId] = useState(null);
  const { cartCount, wishlistCount, addToCart, toggleWishlist, isWishlisted, customProducts } =
    useShop();

  const isSalwar = categorySlug === 'salwar-suits';
  const categoryInfo = categoryProducts[categorySlug] || {
    slug: categorySlug,
    title: isSalwar ? 'Latest Salwar Suit & Custom Products' : 'Products Collection',
    items: [],
  };

  const baseItems = useMemo(() => {
    if (isSalwar) {
      return customProducts.map((p) => ({
        id: p.id,
        name: p.name,
        category: p.category || 'Salwar Suit',
        image: p.image,
        price: Number(p.price) || 999,
        oldPrice: p.oldPrice ? Number(p.oldPrice) : 1499,
        discount: '-20%',
        rating: 4.5,
        reviews: 'New',
        itemSlug: 'women',
      }));
    }
    return categoryInfo.items;
  }, [isSalwar, customProducts, categoryInfo]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = q
      ? baseItems.filter((item) => item.name.toLowerCase().includes(q))
      : [...baseItems];

    if (sortBy === 'low') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'high') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'rating') list.sort((a, b) => b.rating - a.rating);

    return list;
  }, [baseItems, search, sortBy]);

  const handleAdd = (item) => {
    addToCart(item, 1);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="category-shell">
      <header className="cat-header">
        <div className="cat-navbar">
          <Link to="/home" className="cat-logo">
            AADI <span>SHOP</span>
          </Link>

          <div className="cat-search-box">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Search in ${categoryInfo.title}...`}
            />
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>

          <div className="cat-nav-icons">
            <Link to="/home" className="cat-nav-icon" title="Home">
              <i className="fa-solid fa-house"></i>
            </Link>
            <Link to="/wishlist" className="cat-nav-icon" title="Wishlist">
              <i className="fa-regular fa-heart"></i>
              <span className="counter">{wishlistCount}</span>
            </Link>
            <Link to="/cart" className="cat-nav-icon" title="Cart">
              <i className="fa-solid fa-cart-shopping"></i>
              <span className="counter">{cartCount}</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="cat-page">
        <div className="cat-page-top">
          <div>
            <h1>{categoryInfo.title}</h1>
            <p>
              Showing {filteredItems.length} product{filteredItems.length === 1 ? '' : 's'}
            </p>
          </div>

          <div className="cat-controls">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Sort By: Featured</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Customer Rating</option>
            </select>

            {isSalwar && (
              <Link to="/product-dashboard" className="cat-add-link">
                + Manage Custom Products
              </Link>
            )}
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="empty-state">
            <p>
              {isSalwar
                ? 'No custom products added yet. Add products from the Product Dashboard!'
                : `No products found matching "${search}".`}
            </p>
            {isSalwar ? (
              <Link to="/product-dashboard" className="cat-add-link">
                Open Product Dashboard
              </Link>
            ) : (
              <button type="button" onClick={() => setSearch('')}>
                Reset Search
              </button>
            )}
          </div>
        ) : (
          <div className="cat-product-grid">
            {filteredItems.map((item) => {
              const wishlisted = isWishlisted(item.id) || isWishlisted(item.name);
              const detailRoute = `/item/${item.itemSlug || 'shirt'}`;
              return (
                <div className="cat-product-card" key={item.id}>
                  <div className="cat-product-image">
                    {item.discount && <span className="discount">{item.discount}</span>}
                    <button
                      type="button"
                      className={`wishlist ${wishlisted ? 'active' : ''}`}
                      onClick={() => toggleWishlist(item)}
                      aria-label="Toggle wishlist"
                    >
                      <i className={wishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}></i>
                    </button>
                    <Link to={detailRoute} state={{ product: item }}>
                      <img src={item.image} alt={item.name} loading="lazy" />
                    </Link>
                  </div>

                  <div className="cat-product-info">
                    <span className="category">{item.category}</span>
                    <Link to={detailRoute} state={{ product: item }} className="cat-title-link">
                      <h3>{item.name}</h3>
                    </Link>

                    <div className="rating">
                      <i className="fa-solid fa-star"></i>
                      <span>{item.rating}</span>
                      <small>({item.reviews})</small>
                    </div>

                    <div className="price-row">
                      <span className="price">₹{Number(item.price).toLocaleString('en-IN')}</span>
                      {item.oldPrice > 0 && (
                        <span className="old-price">
                          ₹{Number(item.oldPrice).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      className={`cart-btn ${addedId === item.id ? 'added' : ''}`}
                      onClick={() => handleAdd(item)}
                    >
                      <i
                        className={`fa-solid ${
                          addedId === item.id ? 'fa-check' : 'fa-cart-shopping'
                        }`}
                      ></i>{' '}
                      {addedId === item.id ? 'Added' : 'Add to Cart'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
