import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

const ShopContext = createContext(null);

const DEFAULT_CART = [
  {
    id: 'cart-seed-1',
    name: "Men's Oversized T-Shirt",
    price: 799,
    oldPrice: 999,
    image: '/home_page/image/T_shirt.png',
    size: 'L',
    color: 'Black',
    qty: 1,
  },
  {
    id: 'cart-seed-2',
    name: "Men's Blue Jeans",
    price: 1299,
    oldPrice: 1749,
    image: '/home_page/image/jeans.png',
    size: '32',
    color: 'Blue',
    qty: 1,
  },
];

const DEFAULT_WISHLIST = [
  {
    id: 'wish-seed-1',
    name: "Men's Oversized T-Shirt",
    price: 799,
    oldPrice: 999,
    discount: '-20%',
    rating: 4.5,
    reviews: '120',
    image: '/home_page/image/T_shirt.png',
    itemSlug: 't-shirt',
  },
  {
    id: 'wish-seed-2',
    name: "Women's Pink Dress",
    price: 1699,
    oldPrice: 1999,
    discount: '-15%',
    rating: 4.6,
    reviews: '98',
    image: '/home_page/image/Dresses.png',
    itemSlug: 'women',
  },
  {
    id: 'wish-seed-3',
    name: 'Sports Shoes',
    price: 1499,
    oldPrice: 1899,
    discount: '-22%',
    rating: 4.4,
    reviews: '112',
    image: '/home_page/image/shoes.png',
    itemSlug: 'shoes',
  },
];

const DEFAULT_ORDERS = [
  {
    id: 'ADI10245',
    customer: 'Rahul Kumar',
    product: "Men's Premium T-Shirt",
    description: 'Comfortable premium cotton T-shirt',
    image: '/home_page/image/T_shirt.png',
    size: 'M',
    color: 'Black',
    qty: 1,
    amount: 799,
    payment: 'Online Payment',
    status: 'Delivered',
    date: '18 Sep 2026',
    deliveryDate: '20 Sep 2026',
  },
  {
    id: 'ADI10231',
    customer: 'Priya Singh',
    product: 'Classic Blue Jeans',
    description: 'Premium denim jeans with comfortable fit',
    image: '/home_page/image/jeans.png',
    size: '32',
    color: 'Blue',
    qty: 1,
    amount: 1299,
    payment: 'Cash on Delivery',
    status: 'Shipped',
    date: '15 Sep 2026',
    deliveryDate: '19 Sep 2026',
  },
  {
    id: 'ADI10218',
    customer: 'Amit Verma',
    product: 'Sports Shoes',
    description: 'Lightweight running & sports shoes',
    image: '/home_page/image/shoes.png',
    size: '9',
    color: 'White/Black',
    qty: 1,
    amount: 1499,
    payment: 'UPI',
    status: 'Processing',
    date: '12 Sep 2026',
    deliveryDate: '21 Sep 2026',
  },
  {
    id: 'ADI10199',
    customer: 'Sneha Gupta',
    product: "Women's Pink Dress",
    description: 'Elegant party & casual dress',
    image: '/home_page/image/Dresses.png',
    size: 'M',
    color: 'Pink',
    qty: 1,
    amount: 1699,
    payment: 'Card',
    status: 'Pending',
    date: '10 Sep 2026',
    deliveryDate: '22 Sep 2026',
  },
  {
    id: 'ADI10175',
    customer: 'Rohan Das',
    product: 'Kids Hoodie',
    description: 'Warm winter fleece hoodie',
    image: '/home_page/image/Hoodies.png',
    size: 'L',
    color: 'Grey',
    qty: 2,
    amount: 1998,
    payment: 'Cash on Delivery',
    status: 'Cancelled',
    date: '05 Sep 2026',
    deliveryDate: '-',
  },
];

const DEFAULT_CATEGORIES = [
  { id: 'cat-1', name: 'Men', count: 24, status: 'Active', date: '10 Sep 2025', icon: 'fa-shirt', route: '/products/men' },
  { id: 'cat-2', name: 'Women', count: 32, status: 'Active', date: '11 Sep 2025', icon: 'fa-person-dress', route: '/products/women' },
  { id: 'cat-3', name: 'Kids', count: 18, status: 'Active', date: '12 Sep 2025', icon: 'fa-child', route: '/products/kids' },
  { id: 'cat-4', name: 'Footwear', count: 9, status: 'Active', date: '15 Sep 2025', icon: 'fa-shoe-prints', route: '/products/shoes' },
  { id: 'cat-5', name: 'Winter Wear', count: 3, status: 'Active', date: '14 Sep 2025', icon: 'fa-snowflake', route: '/products/hoodies' },
  { id: 'cat-6', name: 'Watches', count: 10, status: 'Active', date: '16 Sep 2025', icon: 'fa-clock', route: '/products/watches' },
  { id: 'cat-7', name: 'Electronics', count: 30, status: 'Active', date: '17 Sep 2025', icon: 'fa-laptop', route: '/products/laptops' },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage('aadiCart', DEFAULT_CART));
  const [wishlist, setWishlist] = useState(() => readStorage('aadiWishlist', DEFAULT_WISHLIST));
  const [customProducts, setCustomProducts] = useState(() => readStorage('aadiShopProducts', []));
  const [orders, setOrders] = useState(() => readStorage('aadiOrders', DEFAULT_ORDERS));
  const [categories, setCategories] = useState(() => readStorage('aadiCategories', DEFAULT_CATEGORIES));
  const [user, setUser] = useState(() => readStorage('aadiUser', null));
  const [toast, setToast] = useState({ message: '', visible: false });

  useEffect(() => {
    try {
      localStorage.setItem('aadiCart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('aadiWishlist', JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      localStorage.setItem('aadiShopProducts', JSON.stringify(customProducts));
    } catch {}
  }, [customProducts]);

  useEffect(() => {
    try {
      localStorage.setItem('aadiOrders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('aadiCategories', JSON.stringify(categories));
    } catch {}
  }, [categories]);

  useEffect(() => {
    try {
      if (user) localStorage.setItem('aadiUser', JSON.stringify(user));
      else localStorage.removeItem('aadiUser');
    } catch {}
  }, [user]);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2200);
  }, []);

  const addToCart = useCallback(
    (product, qty = 1, options = {}) => {
      setCart((prev) => {
        const existingIndex = prev.findIndex(
          (item) => item.id === product.id || item.name === product.name
        );
        if (existingIndex !== -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            qty: updated[existingIndex].qty + qty,
          };
          return updated;
        }
        return [
          ...prev,
          {
            id: product.id || `prod-${Date.now()}`,
            name: product.name || product.title,
            price: Number(product.price) || 799,
            oldPrice: Number(product.oldPrice) || 999,
            image: product.image || '/home_page/image/T_shirt.png',
            size: options.size || 'M',
            color: options.color || 'Default',
            qty,
          },
        ];
      });
      showToast(`${product.name || product.title} added to cart ✓`);
    },
    [showToast]
  );

  const removeFromCart = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const updateCartQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, qty: Math.max(1, item.qty + delta) } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const isWishlisted = useCallback(
    (idOrName) => wishlist.some((w) => w.id === idOrName || w.name === idOrName),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((w) => w.id === product.id || w.name === product.name);
        if (exists) {
          showToast('Removed from Wishlist');
          return prev.filter((w) => w.id !== product.id && w.name !== product.name);
        }
        showToast('Added to Wishlist ❤️');
        return [
          ...prev,
          {
            id: product.id || `wish-${Date.now()}`,
            name: product.name || product.title,
            price: Number(product.price) || 799,
            oldPrice: Number(product.oldPrice) || 999,
            discount: product.discount || '-20%',
            rating: product.rating || 4.5,
            reviews: product.reviews || '120',
            image: product.image || '/home_page/image/T_shirt.png',
            itemSlug: product.itemSlug || 'shirt',
          },
        ];
      });
    },
    [showToast]
  );

  const removeFromWishlist = useCallback((id) => {
    setWishlist((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const addAllWishlistToCart = useCallback(() => {
    if (!wishlist.length) return false;
    wishlist.forEach((item) => {
      addToCart(item, 1);
    });
    showToast('All wishlist items added to cart ✓');
    return true;
  }, [wishlist, addToCart, showToast]);

  const addCustomProduct = useCallback((product) => {
    const newProd = {
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      ...product,
    };
    setCustomProducts((prev) => [newProd, ...prev]);
    return newProd;
  }, []);

  const deleteCustomProduct = useCallback((id) => {
    setCustomProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const placeOrder = useCallback(
    ({ address, paymentMethod, totalAmount, items }) => {
      const orderItems = items && items.length ? items : cart;
      const first = orderItems[0] || {
        name: 'AADI Shop Order',
        image: '/home_page/image/T_shirt.png',
        size: 'M',
        color: 'Black',
        qty: 1,
      };
      const newOrderId = `ORD${Math.floor(100 + Math.random() * 900)}`;
      const today = new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
      const newOrder = {
        id: newOrderId,
        customer: address?.name || user?.name || 'Rahul Kumar',
        product:
          orderItems.length > 1
            ? `${first.name} (+${orderItems.length - 1} more)`
            : first.name,
        description: `${orderItems.reduce((s, i) => s + i.qty, 0)} item(s) ordered via ${paymentMethod.toUpperCase()}`,
        image: first.image,
        size: first.size || 'M',
        color: first.color || 'Standard',
        qty: orderItems.reduce((s, i) => s + i.qty, 0),
        amount: totalAmount,
        payment: paymentMethod.toUpperCase(),
        status: 'Confirmed',
        date: today,
        deliveryDate: 'Within 3-5 days',
      };
      setOrders((prev) => [newOrder, ...prev]);
      clearCart();
      return newOrder;
    },
    [cart, user, clearCart]
  );

  const addCategory = useCallback((name) => {
    const newCat = {
      id: `cat-${Date.now()}`,
      name: name.trim(),
      count: 0,
      status: 'Active',
      date: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      icon: 'fa-tag',
      route: '/products/men',
    };
    setCategories((prev) => [newCat, ...prev]);
    return newCat;
  }, []);

  const login = useCallback((email) => {
    const namePart = email.split('@')[0] || 'Customer';
    const loggedUser = {
      name: namePart.charAt(0).toUpperCase() + namePart.slice(1),
      email,
    };
    setUser(loggedUser);
    return loggedUser;
  }, []);

  const register = useCallback(({ name, email, mobile }) => {
    const newUser = { name, email, mobile };
    setUser(newUser);
    return newUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const wishlistCount = wishlist.length;

  return (
    <ShopContext.Provider
      value={{
        cart,
        cartCount,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        wishlist,
        wishlistCount,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        addAllWishlistToCart,
        customProducts,
        addCustomProduct,
        deleteCustomProduct,
        orders,
        placeOrder,
        categories,
        addCategory,
        user,
        login,
        register,
        logout,
        toast,
        showToast,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used inside ShopProvider');
  return ctx;
}
