import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { useShop } from '../context/ShopContext';

export default function AdminSalesReportPage() {
  const { orders } = useShop();
  const [period, setPeriod] = useState('Monthly');
  const [search, setSearch] = useState('');

  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.amount || 0), 0) + 90860;

  return (
    <AdminLayout searchQuery={search} onSearchChange={setSearch}>
      <div className="admin-page-head">
        <div>
          <h1>Sales Report</h1>
          <p>Analyze revenue, conversion, and category sales performance</p>
        </div>
        <select
          className="admin-period-select"
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>Weekly</option>
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>

      <section className="admin-stats-grid">
        <div className="stat-card green">
          <div className="stat-icon"><i className="fa-solid fa-indian-rupee-sign"></i></div>
          <div>
            <p>{period} Revenue</p>
            <h2>₹ {totalRevenue.toLocaleString('en-IN')}</h2>
            <small><b>↗ 24%</b> vs previous period</small>
          </div>
        </div>
        <div className="stat-card yellow">
          <div className="stat-icon"><i className="fa-solid fa-cart-shopping"></i></div>
          <div>
            <p>Orders Completed</p>
            <h2>1,420</h2>
            <small><b>↗ 18%</b> growth</small>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon"><i className="fa-solid fa-chart-line"></i></div>
          <div>
            <p>Avg. Order Value</p>
            <h2>₹ 1,245</h2>
            <small><b>↗ 7%</b> increase</small>
          </div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><i className="fa-solid fa-rotate-left"></i></div>
          <div>
            <p>Return Rate</p>
            <h2>1.8%</h2>
            <small>Low return rate</small>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="panel-head">
          <h3>Category Revenue Breakdown</h3>
        </div>
        <div className="sales-bars">
          {[
            { label: "Men's Fashion", pct: 82, val: '₹ 42,500' },
            { label: "Women's Collection", pct: 68, val: '₹ 31,200' },
            { label: 'Electronics & Audio', pct: 54, val: '₹ 24,800' },
            { label: 'Footwear & Shoes', pct: 46, val: '₹ 18,900' },
            { label: 'Kids Wear', pct: 32, val: '₹ 12,400' },
          ].map((row) => (
            <div className="sales-bar-row" key={row.label}>
              <div className="sales-bar-meta">
                <span>{row.label}</span>
                <strong>{row.val}</strong>
              </div>
              <div className="sales-bar-track">
                <div className="sales-bar-fill" style={{ width: `${row.pct}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </AdminLayout>
  );
}
