import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AdminLayout from '../components/AdminLayout';
import { useShop } from '../context/ShopContext';

export default function AdminCategoriesPage() {
  const { categories, addCategory, showToast } = useShop();
  const [search, setSearch] = useState('');
  const [popupOpen, setPopupOpen] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return categories;
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [categories, search]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      showToast('Please enter category name');
      return;
    }
    addCategory(newCategoryName);
    showToast(`${newCategoryName.trim()} category added successfully!`);
    setNewCategoryName('');
    setPopupOpen(false);
  };

  return (
    <AdminLayout searchQuery={search} onSearchChange={setSearch}>
      <div className="admin-page-head">
        <div>
          <h1>Categories</h1>
          <p>Organize and manage your Aadi Shop store categories</p>
        </div>
        <button type="button" className="admin-add-btn" onClick={() => setPopupOpen(true)}>
          <i className="fa-solid fa-plus"></i> Add Category
        </button>
      </div>

      <section className="panel">
        <div className="admin-filters">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search categories..."
          />
        </div>

        <div className="admin-categories-grid">
          {filtered.map((cat) => (
            <Link to={cat.route || '/products/men'} className="admin-category-card" key={cat.id}>
              <div className="cat-icon-box">
                <i className={`fa-solid ${cat.icon || 'fa-tag'}`}></i>
              </div>
              <div className="cat-info">
                <h3>{cat.name}</h3>
                <p>{cat.count} Products</p>
                <div className="cat-bottom">
                  <span className="status-pill active">{cat.status}</span>
                  <small>{cat.date}</small>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {popupOpen && (
        <div className="admin-modal-overlay" onClick={() => setPopupOpen(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Category</h2>
              <button type="button" onClick={() => setPopupOpen(false)}>
                <i className="fa-solid fa-xmark"></i>
              </button>
            </div>
            <p style={{ color: '#8ea3ad', marginBottom: 12 }}>
              Create a new category for your products.
            </p>
            <form onSubmit={handleSave}>
              <input
                type="text"
                value={newCategoryName}
                onChange={(e) => setNewCategoryName(e.target.value)}
                placeholder="Category name"
              />
              <div className="modal-buttons">
                <button type="button" className="cancel" onClick={() => setPopupOpen(false)}>
                  Cancel
                </button>
                <button type="submit" className="save">
                  <i className="fa-solid fa-plus"></i> Add Category
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
