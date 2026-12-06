import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export default function AdminLayout({ children, searchQuery = '', onSearchChange }) {
  const { orders, showToast } = useShop();

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <Link to="/admin" className="admin-brand" style={{ textDecoration: 'none', color: 'inherit' }}>
          <img src="/home_page/Admin_Panel/Aadi_Shop_Logo.png" alt="Aadi Shop Logo" />
          <div className="admin-brand-text">
            <strong>AADI</strong>
            <span>SHOP</span>
          </div>
          <div className="admin-tagline">Style for Everyone</div>
        </Link>

        <div className="admin-search-box">
          <i className="fa-solid fa-magnifying-glass"></i>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            placeholder="Search products, orders, customers..."
          />
        </div>

        <div className="admin-top-actions">
          <button
            type="button"
            className="admin-notification"
            onClick={() => showToast('You have 3 new notifications.')}
          >
            <i className="fa-regular fa-bell"></i>
            <b>3</b>
          </button>

          <Link to="/admin/profile" className="admin-profile" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="admin-avatar">NK</div>
            <div>
              <strong>Nitesh Kumar</strong>
              <small>Admin</small>
            </div>
            <i className="fa-solid fa-chevron-down"></i>
          </Link>
        </div>
      </header>

      <div className="admin-layout">
        <aside className="admin-sidebar">
          <nav>
            <NavLink to="/admin" end className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <i className="fa-solid fa-house"></i>
              <span>Dashboard</span>
            </NavLink>

            <NavLink to="/admin/products" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <i className="fa-solid fa-box"></i>
              <span>Products</span>
            </NavLink>

            <NavLink to="/admin/orders" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <i className="fa-solid fa-bag-shopping"></i>
              <span>Orders</span>
              <em>{orders.length}</em>
            </NavLink>

            <NavLink to="/admin/customers" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <i className="fa-solid fa-users"></i>
              <span>Customers</span>
            </NavLink>

            <NavLink to="/admin/categories" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <i className="fa-solid fa-layer-group"></i>
              <span>Categories</span>
            </NavLink>

            <NavLink to="/admin/sales-report" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <i className="fa-solid fa-chart-line"></i>
              <span>Sales Report</span>
            </NavLink>

            <NavLink to="/admin/profile" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <i className="fa-solid fa-user-tie"></i>
              <span>Admin Profile</span>
            </NavLink>

            <NavLink to="/admin/settings" className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}>
              <i className="fa-solid fa-gear"></i>
              <span>Settings</span>
            </NavLink>
          </nav>

          <div className="admin-store-card">
            <div className="mini-logo">
              AADI <span>SHOP</span>
            </div>
            <p>
              Fashion
              <br />
              Quality <i>Only</i>
              <br />
              <b>Best Price</b>
            </p>
            <Link to="/home" className="view-store-btn">
              View Store <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </aside>

        <main className="admin-content">{children}</main>
      </div>

      <footer className="admin-footer">
        <div className="footer-brand">
          <img src="/home_page/Admin_Panel/Aadi_Shop_Logo.png" alt="Aadi" />
          <div>
            <b>
              AADI <span>SHOP</span>
            </b>
            <small>Style for Everyone</small>
          </div>
        </div>

        <div className="footer-links">
          <Link to="/home">Storefront</Link>
          <Link to="/admin/products">Products</Link>
          <Link to="/admin/orders">Orders</Link>
          <Link to="/admin/settings">Settings</Link>
        </div>

        <small>© 2026 Aadi Shop. All rights reserved.</small>
      </footer>
    </div>
  );
}
