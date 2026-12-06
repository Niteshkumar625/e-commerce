import React, { useMemo, useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { useShop } from '../context/ShopContext';

export default function AdminOrdersPage() {
  const { orders } = useShop();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((o) => {
      const matchSearch =
        !q ||
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q);
      const matchStatus = statusFilter === 'all' || o.status.toLowerCase() === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [orders, search, statusFilter]);

  return (
    <AdminLayout searchQuery={search} onSearchChange={setSearch}>
      <div className="admin-page-head">
        <div>
          <h1>Orders</h1>
          <p>Manage and track all customer orders</p>
        </div>
      </div>

      <section className="admin-stats-grid">
        <div className="stat-card yellow">
          <div className="stat-icon"><i className="fa-solid fa-bag-shopping"></i></div>
          <div>
            <p>Total Orders</p>
            <h2>{orders.length}</h2>
            <small><b>↗ 12%</b> this month</small>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon"><i className="fa-solid fa-clock"></i></div>
          <div>
            <p>Pending</p>
            <h2>{orders.filter((o) => o.status === 'Pending').length}</h2>
            <small>Need attention</small>
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><i className="fa-solid fa-circle-check"></i></div>
          <div>
            <p>Delivered</p>
            <h2>{orders.filter((o) => o.status === 'Delivered').length}</h2>
            <small>Successfully delivered</small>
          </div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><i className="fa-solid fa-circle-xmark"></i></div>
          <div>
            <p>Cancelled</p>
            <h2>{orders.filter((o) => o.status === 'Cancelled').length}</h2>
            <small>Cancelled orders</small>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="admin-filters">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search order, customer or product..."
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="processing">Processing</option>
            <option value="shipped">Shipped</option>
            <option value="delivered">Delivered</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Amount</th>
                <th>Payment</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((o) => (
                <tr key={o.id}>
                  <td><strong>#{o.id}</strong></td>
                  <td>{o.customer}</td>
                  <td>{o.product}</td>
                  <td><strong>₹{o.amount.toLocaleString('en-IN')}</strong></td>
                  <td>{o.payment}</td>
                  <td>
                    <span className={`status-pill ${o.status.toLowerCase()}`}>{o.status}</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="view-btn"
                      onClick={() => setSelectedOrder(o)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {selectedOrder && (
        <div className="admin-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Order #{selectedOrder.id}</h2>
              <button type="button" onClick={() => setSelectedOrder(null)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <div className="order-modal-details">
              <p><strong>Customer:</strong> {selectedOrder.customer}</p>
              <p><strong>Product:</strong> {selectedOrder.product}</p>
              <p><strong>Quantity:</strong> {selectedOrder.qty}</p>
              <p><strong>Amount:</strong> ₹{selectedOrder.amount.toLocaleString('en-IN')}</p>
              <p><strong>Payment:</strong> {selectedOrder.payment}</p>
              <p><strong>Status:</strong> {selectedOrder.status}</p>
              <p><strong>Date:</strong> {selectedOrder.date}</p>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
