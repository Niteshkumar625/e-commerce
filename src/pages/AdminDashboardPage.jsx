import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';

const TOP_PRODUCTS = [
  {
    name: 'Oversized T-Shirt',
    price: '₹ 799',
    sold: '125 sold',
    image: '/home_page/Admin_Panel/image_file/t_shirt_image/image15.png',
  },
  {
    name: 'Straight Fit Jeans',
    price: '₹ 1,299',
    sold: '98 sold',
    image: '/home_page/image/jeans.png',
  },
  {
    name: "Women's Dress",
    price: '₹ 1,699',
    sold: '87 sold',
    image: '/home_page/image/women.png',
  },
  {
    name: 'Hoodie',
    price: '₹ 1,499',
    sold: '64 sold',
    image: '/home_page/image/Hoodies.png',
  },
  {
    name: 'Sports Shoes',
    price: '₹ 1,499',
    sold: '52 sold',
    image: '/home_page/image/shoes.png',
  },
];

export default function AdminDashboardPage() {
  const [search, setSearch] = useState('');
  const [timeframe, setTimeframe] = useState('Last 7 Days');
  const navigate = useNavigate();

  const filteredTop = TOP_PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <AdminLayout searchQuery={search} onSearchChange={setSearch}>
      {/* WELCOME */}
      <section className="admin-welcome">
        <div>
          <h1>
            Welcome Back, <span>Nitesh Kumar</span> 👋
          </h1>
          <p>Here's what's happening with your store today.</p>
        </div>

        <div className="welcome-slogan">
          Better
          <br />
          Fashion
          <br />
          Bigger Dreams
        </div>
      </section>

      <section className="admin-main-grid">
        <div className="center-area">
          {/* STAT CARDS */}
          <div className="admin-stats-grid">
            <div className="stat-card yellow">
              <div className="stat-icon">
                <i className="fa-solid fa-cart-shopping"></i>
              </div>
              <div>
                <p>Total Orders</p>
                <h2>50.1K</h2>
                <small>
                  <b>↗ 90%</b> vs last week
                </small>
              </div>
            </div>

            <div className="stat-card green">
              <div className="stat-icon">
                <i className="fa-solid fa-indian-rupee-sign"></i>
              </div>
              <div>
                <p>Total Sales</p>
                <h2>₹ 90,860</h2>
                <small>
                  <b>↗ 80%</b> vs last week
                </small>
              </div>
            </div>

            <div className="stat-card blue">
              <div className="stat-icon">
                <i className="fa-solid fa-users"></i>
              </div>
              <div>
                <p>Total Customers</p>
                <h2>2.1M</h2>
                <small>
                  <b>↗ 50%</b> vs last week
                </small>
              </div>
            </div>

            <div className="stat-card purple">
              <div className="stat-icon">
                <i className="fa-solid fa-gift"></i>
              </div>
              <div>
                <p>Total Products</p>
                <h2>60,262</h2>
                <small>
                  <b>↗ 40%</b> vs last week
                </small>
              </div>
            </div>
          </div>

          {/* ANALYTICS */}
          <div className="analytics-grid">
            <div className="panel sales-panel">
              <div className="panel-head">
                <h3>Sales Overview</h3>
                <select value={timeframe} onChange={(e) => setTimeframe(e.target.value)}>
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 6 Months</option>
                </select>
              </div>

              <div className="chart">
                <div className="y-labels">
                  <span>₹ 10,000</span>
                  <span>₹ 7,500</span>
                  <span>₹ 5,000</span>
                  <span>₹ 2,500</span>
                  <span>₹ 0</span>
                </div>

                <div className="chart-area">
                  <svg viewBox="0 0 700 250" preserveAspectRatio="none">
                    <path
                      className="area"
                      d="M20,205 C75,180 95,180 140,160 S205,135 250,145 S310,155 360,125 S425,115 470,130 S525,155 565,135 S625,95 675,55 L675,230 L20,230 Z"
                    ></path>
                    <path
                      className="line"
                      d="M20,205 C75,180 95,180 140,160 S205,135 250,145 S310,155 360,125 S425,115 470,130 S525,155 565,135 S625,95 675,55"
                    ></path>
                    <g className="points">
                      <circle cx="20" cy="205" r="5"></circle>
                      <circle cx="140" cy="160" r="5"></circle>
                      <circle cx="250" cy="145" r="5"></circle>
                      <circle cx="360" cy="125" r="5"></circle>
                      <circle cx="470" cy="130" r="5"></circle>
                      <circle cx="565" cy="135" r="5"></circle>
                      <circle cx="675" cy="55" r="5"></circle>
                    </g>
                  </svg>

                  <div className="x-labels">
                    <span>Sep 9</span>
                    <span>Sep 10</span>
                    <span>Sep 11</span>
                    <span>Sep 12</span>
                    <span>Sep 13</span>
                    <span>Sep 14</span>
                    <span>Sep 15</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="panel category-panel">
              <h3>Orders by Category</h3>
              <div className="donut">
                <div className="donut-hole">
                  <strong>48</strong>
                  <span>Total Orders</span>
                </div>
              </div>
              <ul className="legend">
                <li>
                  <i className="dot d1"></i> Men's Wear <b>45%</b>
                </li>
                <li>
                  <i className="dot d2"></i> Women's Wear <b>25%</b>
                </li>
                <li>
                  <i className="dot d3"></i> Kids Wear <b>15%</b>
                </li>
                <li>
                  <i className="dot d4"></i> Accessories <b>10%</b>
                </li>
                <li>
                  <i className="dot d5"></i> Others <b>5%</b>
                </li>
              </ul>
            </div>
          </div>

          {/* TOP SELLING */}
          <div className="panel products-panel">
            <div className="panel-head">
              <h3>Top Selling Products</h3>
              <Link to="/admin/products">View All →</Link>
            </div>

            <div className="admin-products-row">
              {filteredTop.map((prod) => (
                <article className="admin-product-card" key={prod.name}>
                  <div className="product-img">
                    <img src={prod.image} alt={prod.name} />
                  </div>
                  <h4>{prod.name}</h4>
                  <strong>{prod.price}</strong>
                  <small>🔥 {prod.sold}</small>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <aside className="right-panel">
          <button
            type="button"
            className="add-product"
            onClick={() => navigate('/product-dashboard')}
          >
            <i className="fa-solid fa-plus"></i> Add New Product
          </button>

          <div className="side-box">
            <h3>Quick Links</h3>
            <button type="button" onClick={() => navigate('/admin/orders')}>
              <i className="fa-solid fa-truck"></i> View Orders <span>→</span>
            </button>
            <button type="button" onClick={() => navigate('/admin/products')}>
              <i className="fa-solid fa-box"></i> Manage Products <span>→</span>
            </button>
            <button type="button" onClick={() => navigate('/admin/categories')}>
              <i className="fa-solid fa-tag"></i> Add Category <span>→</span>
            </button>
            <button type="button" onClick={() => navigate('/admin/customers')}>
              <i className="fa-solid fa-users"></i> View Customers <span>→</span>
            </button>
          </div>

          <div className="side-box activity">
            <div className="activity-head">
              <h3>Recent Activity</h3>
              <Link to="/admin/orders">View All →</Link>
            </div>

            <div className="activity-item">
              <i className="fa-solid fa-cart-shopping green-icon"></i>
              <div>
                <b>New order received</b>
                <p>#AADI1024 · ₹ 1,299</p>
                <small>2 mins ago</small>
              </div>
            </div>

            <div className="activity-item">
              <i className="fa-solid fa-box blue-icon"></i>
              <div>
                <b>Product added</b>
                <p>Men's Hoodie</p>
                <small>12 mins ago</small>
              </div>
            </div>

            <div className="activity-item">
              <i className="fa-solid fa-circle-check purple-icon"></i>
              <div>
                <b>Order delivered</b>
                <p>#AADI1020 · ₹ 899</p>
                <small>1 hour ago</small>
              </div>
            </div>

            <div className="activity-item">
              <i className="fa-solid fa-user blue-icon"></i>
              <div>
                <b>New customer registered</b>
                <p>Rahul Sharma</p>
                <small>2 hours ago</small>
              </div>
            </div>
          </div>
        </aside>
      </section>
    </AdminLayout>
  );
}
