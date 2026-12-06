import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import StoreLayout from '../components/StoreLayout';
import { useShop } from '../context/ShopContext';

const STATUS_TABS = ['All Orders', 'Confirmed', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function MyOrdersPage() {
  const { orders, addToCart, showToast } = useShop();
  const [statusFilter, setStatusFilter] = useState('All Orders');
  const [search, setSearch] = useState('');

  const filteredOrders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus =
        statusFilter === 'All Orders' ||
        order.status.toLowerCase() === statusFilter.toLowerCase();
      const matchesSearch =
        !q ||
        order.id.toLowerCase().includes(q) ||
        order.product.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [orders, statusFilter, search]);

  return (
    <StoreLayout searchQuery={search} onSearchChange={setSearch}>
      <section className="orders-container">
        <div className="orders-page-header">
          <div>
            <h1>
              <i className="fa-solid fa-bag-shopping"></i> My Orders
            </h1>
            <p>Track and manage your orders</p>
          </div>

          <div className="order-count">
            <i className="fa-solid fa-box"></i>
            <span>{filteredOrders.length} Orders</span>
          </div>
        </div>

        <div className="orders-filters">
          {STATUS_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter ${statusFilter === tab ? 'active' : ''}`}
              onClick={() => setStatusFilter(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="empty-state-card">
            <i className="fa-solid fa-box-open"></i>
            <h2>No orders found</h2>
            <p>Try another filter or explore our catalog.</p>
            <Link to="/home" className="primary-action-btn">
              Shop Now
            </Link>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div className="order-card" key={order.id}>
              <div className="order-top">
                <div>
                  <h3>Order #{order.id}</h3>
                  <p>Placed on {order.date}</p>
                </div>

                <span className={`order-status ${order.status.toLowerCase()}`}>
                  <i className="fa-solid fa-circle-check"></i> {order.status}
                </span>
              </div>

              <div className="order-body">
                <img src={order.image} alt={order.product} />

                <div className="order-product-info">
                  <h2>{order.product}</h2>
                  <p>{order.description}</p>

                  <div className="order-details-meta">
                    <span>
                      Size: <b>{order.size}</b>
                    </span>
                    <span>
                      Color: <b>{order.color}</b>
                    </span>
                    <span>
                      Qty: <b>{order.qty}</b>
                    </span>
                  </div>

                  <h2 className="price">₹{Number(order.amount).toLocaleString('en-IN')}</h2>
                </div>

                <div className="order-actions">
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => showToast(`Order #${order.id} • Status: ${order.status}`)}
                  >
                    <i className="fa-solid fa-eye"></i> View Details
                  </button>
                  <button
                    type="button"
                    className="outline-btn"
                    onClick={() =>
                      addToCart({
                        id: `reorder-${order.id}`,
                        name: order.product,
                        price: order.amount,
                        oldPrice: order.amount + 200,
                        image: order.image,
                      })
                    }
                  >
                    <i className="fa-solid fa-rotate-right"></i> Buy Again
                  </button>
                </div>
              </div>

              <div className="order-bottom">
                <span>
                  <i className="fa-solid fa-truck"></i> Expected / Delivery:{' '}
                  <b>{order.deliveryDate}</b>
                </span>
                <span className="success">{order.payment}</span>
              </div>
            </div>
          ))
        )}
      </section>
    </StoreLayout>
  );
}
