import React, { useMemo, useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { useShop } from '../context/ShopContext';

const SEED_ADMIN_PRODUCTS = [
  {
    id: 'PRD001',
    name: "Men's Blue Jeans",
    category: 'Men',
    price: 1299,
    stock: 25,
    status: 'Active',
    image: '/home_page/image/jeans.png',
  },
  {
    id: 'PRD002',
    name: 'Premium White T-Shirt',
    category: 'Men',
    price: 799,
    stock: 12,
    status: 'Active',
    image: '/home_page/image/T_shirt.png',
  },
  {
    id: 'PRD003',
    name: "Women's Party Dress",
    category: 'Women',
    price: 1499,
    stock: 0,
    status: 'Out of Stock',
    image: '/home_page/image/Dresses.png',
  },
];

export default function AdminProductsPage() {
  const { customProducts, addCustomProduct, deleteCustomProduct, showToast } = useShop();
  const [products, setProducts] = useState(SEED_ADMIN_PRODUCTS);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('All Status');
  const [modalOpen, setModalOpen] = useState(false);

  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Men');
  const [newPrice, setNewPrice] = useState('');
  const [newStock, setNewStock] = useState('');

  const allProducts = useMemo(() => {
    const customMapped = customProducts.map((p) => ({
      id: p.id.slice(0, 6).toUpperCase(),
      rawId: p.id,
      name: p.name,
      category: p.category || 'Other',
      price: Number(p.price),
      stock: 20,
      status: 'Active',
      image: p.image || '/home_page/image/shirt2.png',
      isCustom: true,
    }));
    return [...customMapped, ...products];
  }, [customProducts, products]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProducts.filter((p) => {
      const matchSearch = !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
      const matchCat = categoryFilter === 'all' || p.category.toLowerCase() === categoryFilter;
      const matchStatus = statusFilter === 'All Status' || p.status === statusFilter;
      return matchSearch && matchCat && matchStatus;
    });
  }, [allProducts, search, categoryFilter, statusFilter]);

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newPrice) return;
    addCustomProduct({
      name: newName.trim(),
      price: Number(newPrice),
      oldPrice: Number(newPrice) + 300,
      category: newCategory,
      image: '/home_page/image/shirt2.png',
      stock: Number(newStock) || 10,
    });
    setNewName('');
    setNewPrice('');
    setNewStock('');
    setModalOpen(false);
    showToast('Product added to catalog ✓');
  };

  const handleDelete = (item) => {
    if (item.isCustom) {
      deleteCustomProduct(item.rawId);
    } else {
      setProducts((prev) => prev.filter((p) => p.id !== item.id));
    }
    showToast('Product deleted');
  };

  return (
    <AdminLayout searchQuery={search} onSearchChange={setSearch}>
      <div className="admin-page-head">
        <div>
          <h1>Products</h1>
          <p>Manage your Aadi Shop products</p>
        </div>
        <button type="button" className="admin-add-btn" onClick={() => setModalOpen(true)}>
          <i className="fa-solid fa-plus"></i> Add Product
        </button>
      </div>

      <section className="admin-stats-grid">
        <div className="stat-card yellow">
          <div className="stat-icon"><i className="fa-solid fa-box"></i></div>
          <div>
            <p>Total Products</p>
            <h2>{allProducts.length + 125}</h2>
            <small><b>↗ 12%</b> this month</small>
          </div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon"><i className="fa-solid fa-circle-check"></i></div>
          <div>
            <p>Active Products</p>
            <h2>{allProducts.filter((p) => p.status === 'Active').length + 110}</h2>
            <small>87.5% active</small>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon"><i className="fa-solid fa-box-open"></i></div>
          <div>
            <p>Out of Stock</p>
            <h2>08</h2>
            <small>Need attention</small>
          </div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon"><i className="fa-solid fa-triangle-exclamation"></i></div>
          <div>
            <p>Low Stock</p>
            <h2>08</h2>
            <small>Less than 10</small>
          </div>
        </div>
      </section>

      <section className="panel">
        <div className="admin-filters">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
          />
          <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
            <option value="all">All Categories</option>
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="kids">Kids</option>
          </select>
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option>All Status</option>
            <option>Active</option>
            <option>Out of Stock</option>
          </select>
        </div>

        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item) => (
                <tr key={item.id}>
                  <td>
                    <div className="table-product-info">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <strong>{item.name}</strong>
                        <small>ID: #{item.id}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="pill">{item.category}</span>
                  </td>
                  <td>
                    <strong>₹{item.price.toLocaleString('en-IN')}</strong>
                  </td>
                  <td>{item.stock}</td>
                  <td>
                    <span className={`status-pill ${item.status === 'Active' ? 'active' : 'out'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="icon-del-btn"
                      onClick={() => handleDelete(item)}
                      aria-label="Delete"
                    >
                      <i className="fa-solid fa-trash"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {modalOpen && (
        <div className="admin-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Product</h2>
              <button type="button" onClick={() => setModalOpen(false)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <form onSubmit={handleAddProduct}>
              <input
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Product Name"
                required
              />
              <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)}>
                <option>Men</option>
                <option>Women</option>
                <option>Kids</option>
                <option>Accessories</option>
              </select>
              <input
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
                placeholder="Price (₹)"
                required
              />
              <input
                type="number"
                value={newStock}
                onChange={(e) => setNewStock(e.target.value)}
                placeholder="Stock Quantity"
              />
              <div className="modal-buttons">
                <button type="button" className="cancel" onClick={() => setModalOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="save">
                  <i className="fa-solid fa-plus"></i> Add Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
