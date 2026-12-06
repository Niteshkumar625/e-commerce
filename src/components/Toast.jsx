import React from 'react';
import { useShop } from '../context/ShopContext';

export default function Toast() {
  const { toast } = useShop();
  if (!toast.visible) return null;

  return (
    <div className="aadi-toast show" role="status" aria-live="polite">
      {toast.message}
    </div>
  );
}
