import React, { useState } from 'react';
import AdminLayout from '../components/AdminLayout';
import { useShop } from '../context/ShopContext';

export default function AdminSettingsPage() {
  const { showToast } = useShop();
  const [settings, setSettings] = useState({
    storeName: 'AADI SHOP',
    supportEmail: 'nitesh23467876@gmail.com',
    currency: 'INR (₹)',
    orderNotifications: true,
    lowStockAlerts: true,
    codEnabled: true,
    maintenanceMode: false,
  });

  const handleSave = (e) => {
    e.preventDefault();
    showToast('Store settings saved ✓');
  };

  return (
    <AdminLayout>
      <div className="admin-page-head">
        <div>
          <h1>Settings</h1>
          <p>Configure store preferences, notifications, and checkout options</p>
        </div>
      </div>

      <form className="panel settings-form" onSubmit={handleSave}>
        <div className="form-grid-2">
          <div className="form-group">
            <label>Store Name</label>
            <input
              value={settings.storeName}
              onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
            />
          </div>
          <div className="form-group">
            <label>Support Email</label>
            <input
              type="email"
              value={settings.supportEmail}
              onChange={(e) => setSettings({ ...settings, supportEmail: e.target.value })}
            />
          </div>
        </div>

        <div className="settings-toggles">
          {[
            { key: 'orderNotifications', label: 'New Order Email Notifications' },
            { key: 'lowStockAlerts', label: 'Low Stock Inventory Alerts' },
            { key: 'codEnabled', label: 'Enable Cash on Delivery (COD)' },
            { key: 'maintenanceMode', label: 'Store Maintenance Mode' },
          ].map((item) => (
            <label className="toggle-row" key={item.key}>
              <span>{item.label}</span>
              <input
                type="checkbox"
                checked={settings[item.key]}
                onChange={(e) =>
                  setSettings({ ...settings, [item.key]: e.target.checked })
                }
              />
            </label>
          ))}
        </div>

        <button type="submit" className="admin-save-btn">
          Save Settings
        </button>
      </form>
    </AdminLayout>
  );
}
