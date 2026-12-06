import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function StoreLayout({
  children,
  searchQuery = '',
  onSearchChange,
  showSearch = true,
}) {
  const { cartCount, wishlistCount, user, logout } = useShop();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="store-shell">
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <Link to="/home" className="logo" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="logo-icon">
            <i className="fa-solid fa-a"></i>
          </div>
          <div className="logo-text">
            <h2>AADI</h2>
            <span>SHOP</span>
          </div>
        </Link>

        <nav className="menu">
          <NavLink to="/home" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-house" style={{ color: 'orange' }}></i>
            <span>Home</span>
          </NavLink>

          <NavLink to="/products/men" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-shirt" style={{ color: 'orange' }}></i>
            <span>Men</span>
          </NavLink>

          <NavLink to="/products/women" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-person-dress" style={{ color: 'orange' }}></i>
            <span>Women</span>
          </NavLink>

          <NavLink to="/products/kids" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-child" style={{ color: 'orange' }}></i>
            <span>Kids</span>
          </NavLink>

          <NavLink to="/products/t-shirts" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-star" style={{ color: 'orange' }}></i>
            <span>New Arrivals</span>
          </NavLink>

          <NavLink to="/products/watches" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-tag" style={{ color: 'orange' }}></i>
            <span>Offers</span>
          </NavLink>

          <NavLink to="/admin/profile" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-user" style={{ color: 'orange' }}></i>
            <span>Admin Profile</span>
          </NavLink>
        </nav>

        <hr />

        <nav className="menu">
          <NavLink to="/my-orders" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-bag-shopping" style={{ color: 'orange' }}></i>
            <span>My Orders</span>
          </NavLink>

          <NavLink to="/wishlist" onClick={() => setSidebarOpen(false)}>
            <i className="fa-regular fa-heart" style={{ color: 'orange' }}></i>
            <span>Wishlist</span>
          </NavLink>

          <NavLink to="/admin/settings" onClick={() => setSidebarOpen(false)}>
            <i className="fa-solid fa-gear" style={{ color: 'orange' }}></i>
            <span>Settings</span>
          </NavLink>
        </nav>
      </aside>

      {sidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}

      <main className="main">
        <header className="header">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setSidebarOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            <i className="fa-solid fa-bars"></i>
          </button>

          {showSearch && (
            <div className="search-box">
              <i className="fa-solid fa-magnifying-glass"></i>
              <input
                type="text"
                id="searchInput"
                value={searchQuery}
                onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
                placeholder="Search for clothes, shoes, accessories..."
              />
              <button type="button" aria-label="Search">
                <i className="fa-solid fa-magnifying-glass"></i>
              </button>
            </div>
          )}

          <div className="header-right">
            {user ? (
              <div className="header-item" onClick={logout} title="Click to logout">
                <i className="fa-regular fa-user"></i>
                <span>{user.name} (Logout)</span>
              </div>
            ) : (
              <Link to="/login" className="header-link">
                <div className="header-item">
                  <i className="fa-regular fa-user"></i>
                  <span>Login / Register</span>
                </div>
              </Link>
            )}

            <Link to="/wishlist" className="header-link">
              <div className="header-item">
                <i className="fa-regular fa-heart"></i>
                <span>Wishlist</span>
                {wishlistCount > 0 && <div className="badge">{wishlistCount}</div>}
              </div>
            </Link>

            <Link to="/cart" className="header-link">
              <div className="header-item cart">
                <i className="fa-solid fa-cart-shopping"></i>
                <span>Cart</span>
                <div className="badge">{cartCount}</div>
              </div>
            </Link>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
}
