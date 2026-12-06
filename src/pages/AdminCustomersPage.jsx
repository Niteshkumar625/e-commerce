import React, { useMemo, useState } from 'react';
import AdminLayout from '../components/AdminLayout';

const CUSTOMERS_SEED = [
  { id: 1, name: 'Rahul Kumar', email: 'rahul@gmail.com', phone: '+91 9876543210', orders: 14, status: 'Active', joined: '12 Jan 2025' },
  { id: 2, name: 'Priya Singh', email: 'priya@gmail.com', phone: '+91 9823412345', orders: 9, status: 'Active', joined: '04 Feb 2025' },
  { id: 3, name: 'Amit Verma', email: 'amit@gmail.com', phone: '+91 9123456789', orders: 5, status: 'Active', joined: '19 Mar 2025' },
  { id: 4, name: 'Sneha Gupta', email: 'sneha@gmail.com', phone: '+91 9988776655', orders: 2, status: 'Pending', joined: '22 Jun 2025' },
  { id: 5, name: 'Rohan Das', email: 'rohan@gmail.com', phone: '+91 9001122334', orders: 1, status: 'Inactive', joined: '14 Aug 2025' },
];

export default function AdminCustomersPage() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Customers');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CUSTOMERS_SEED.filter((c) => {
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.includes(q);
      const matchStatus =
        statusFilter === 'All Customers' ||
        statusFilter.toLowerCase().includes(c.status.toLowerCase());
      return matchSearch && matchStatus;
    });
  }, [search, statusFilter]);

  return (
    <AdminLayout searchQuery={search} onSearchChange={setSearch}>
      <div className="admin-page-head">
        <div>
          <h1>
            <i className="fa-solid fa-users"></i> Customers
          </h1>
          <p>Manage your customer data and view customer details</p>
        </div>
      </div>

      <section className="admin-stats-grid">
        <div className="stat-card yellow">
          <div className="stat-icon"><i className="fa-solid fa-users"></i></div>
          <div>
            <p>Total Customers</p>
            <h2>1,248</h2>
            <small><b>↗ 12%</b> vs last month</small>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon"><i className="fa-solid fa-user"></i></div>
          <div>
            <p>Active Customers</p>
            <h2>1,102</h2>
            <small><b>↗ 10%</b> vs last month</small>
          </div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><i className="fa-solid fa-user-plus"></i></div>
          <div>
            <p>New Customers</p>
            <h2>146</h2>
            <small><b>↗ 28%</b> vs last month</small>
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><i className="fa-solid fa-lock"></i></div>
          <div>
            <p>Inactive Customers</p>
            <h2>76</h2>
            <small>8% vs last month</small>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="admin-filters">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email or phone..."
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>All Customers</option>
            <option>Active Customers</option>
            <option>Inactive Customers</option>
            <option>Pending Customers</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Total Orders</th>
                <th>Status</th>
                <th>Joined On</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.email}</td>
                  <td>{c.phone}</td>
                  <td>{c.orders}</td>
                  <td>
                    <span className={`status-pill ${c.status.toLowerCase()}`}>{c.status}</span>
                  </td>
                  <td>{c.joined}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AdminLayout>
  );
}
