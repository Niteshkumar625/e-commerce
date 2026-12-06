import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { useShop } from '../context/ShopContext';

export default function AdminProfilePage() {
  const { showToast } = useShop();
  const [profile, setProfile] = useState({
    name: 'Nitesh Kumar',
    role: 'Store Administrator',
    email: 'nitesh23467876@gmail.com',
    phone: '+91 9608370625',
    location: 'Patna, Bihar, India',
    storeName: 'AADI SHOP',
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Admin profile updated successfully ✓');
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1>Admin Profile</h1>
          <p>Manage your personal information and store administrator account</p>
        </div>
      </div>

      <div className="admin-profile-grid">
        <div className="panel profile-summary-card">
          <div className="profile-avatar-large">NK</div>
          <h2>{profile.name}</h2>
          <p className="role-tag">{profile.role}</p>
          <p className="profile-loc">
            <i className="fa-solid fa-location-dot"></i> {profile.location}
          </p>
          <div className="profile-quick-stats">
            <div>
              <strong>50.1K</strong>
              <span>Orders Managed</span>
            </div>
            <div>
              <strong>99.2%</strong>
              <span>Store Rating</span>
            </div>
          </div>
        </div>

        <form className="panel profile-form-card" onSubmit={handleSave}>
          <h3>Account Details</h3>
          <div className="form-grid-2">
            <div className="form-group">
              <label>Full Name</label>
              <input
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Role</label>
              <input
                value={profile.role}
                onChange={(e) => setProfile({ ...profile, role: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Store Name</label>
              <input
                value={profile.storeName}
                onChange={(e) => setProfile({ ...profile, storeName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
              />
            </div>
          </div>
          <button type="submit" className="admin-save-btn">
            Save Profile Changes
          </button>
        </form>
      </div>
    </AdminLayout>
  );
}
