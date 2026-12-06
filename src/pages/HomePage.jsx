import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import StoreLayout from '../components/StoreLayout';
import ProductCard from '../components/ProductCard';
import AadiAssistant from '../components/AadiAssistant';
import { useShop } from '../context/ShopContext';
import homeProducts from '../data/homeProducts.json';

const CATEGORIES = [
  { name: 'Men', image: '/home_page/image/men.png', route: '/products/men' },
  { name: 'Women', image: '/home_page/image/women.png', route: '/products/women' },
  { name: 'Kids', image: '/home_page/image/kids.png', route: '/products/kids' },
  { name: 'T-Shirts', image: '/home_page/image/T_shirt.png', route: '/products/t-shirts' },
  { name: 'Shirts', image: '/home_page/image/shirt.png', route: '/products/shirts' },
  { name: 'Jeans', image: '/home_page/image/jeans.png', route: '/products/jeans' },
  { name: 'Hoodies', image: '/home_page/image/Hoodies.png', route: '/products/hoodies' },
  { name: 'Dresses', image: '/home_page/image/Dresses.png', route: '/products/women' },
];

const HERO_SLIDES = [
  {
    small: 'AADI SHOP',
    titleTop: 'Style That',
    titleGold: 'Defines You',
    subtitle: 'Trendy Clothes  |  Best Quality  |  Affordable Prices',
    sideTitle: ['New', 'Arrivals'],
    sideText: ['Fresh Styles', 'For You'],
    ctaRoute: '/products/men',
  },
  {
    small: 'SEASON SPECIAL',
    titleTop: 'Elevate Your',
    titleGold: 'Everyday Look',
    subtitle: 'Watches  |  Footwear  |  Electronics & More',
    sideTitle: ['Mega', 'Offers'],
    sideText: ['Up to 50%', 'Off Today'],
    ctaRoute: '/products/watches',
  },
  {
    small: 'WOMEN EDIT',
    titleTop: 'Grace In',
    titleGold: 'Every Thread',
    subtitle: 'Sarees  |  Dresses  |  Ethnic & Western',
    sideTitle: ['Ethnic', 'Wear'],
    sideText: ['Curated', 'Collection'],
    ctaRoute: '/products/sarees',
  },
  {
    small: 'TECH & GADGETS',
    titleTop: 'Smart Gear',
    titleGold: 'Built For You',
    subtitle: 'Laptops  |  Bluetooth Audio  |  Mobiles',
    sideTitle: ['Tech', 'Deals'],
    sideText: ['Top Rated', 'Gadgets'],
    ctaRoute: '/products/laptops',
  },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [heroIndex, setHeroIndex] = useState(0);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const { customProducts } = useShop();

  const allProducts = useMemo(() => {
    const mappedCustom = customProducts.map((p) => ({
      id: p.id,
      name: p.name,
      image: p.image,
      price: Number(p.price),
      oldPrice: p.oldPrice ? Number(p.oldPrice) : 0,
      discount: '-15%',
      rating: 4.6,
      reviews: 'New',
      categoryRoute: '/products/salwar-suits',
    }));
    return [...mappedCustom, ...homeProducts];
  }, [customProducts]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allProducts;
    return allProducts.filter((p) => p.name.toLowerCase().includes(q));
  }, [allProducts, searchQuery]);

  const activeSlide = HERO_SLIDES[heroIndex];

  return (
    <StoreLayout searchQuery={searchQuery} onSearchChange={setSearchQuery}>
      <section className="content">
        {/* HERO */}
        <div className="hero">
          <div className="hero-content">
            <small>{activeSlide.small}</small>
            <h1>
              {activeSlide.titleTop}
              <br />
              <span>{activeSlide.titleGold}</span>
            </h1>
            <p>{activeSlide.subtitle}</p>
            <Link to={activeSlide.ctaRoute} className="hero-btn">
              Shop Now →
            </Link>
          </div>

          <div className="hero-side">
            <h2>
              {activeSlide.sideTitle[0]}
              <br />
              {activeSlide.sideTitle[1]}
            </h2>
            <p>
              {activeSlide.sideText[0]}
              <br />
              {activeSlide.sideText[1]}
            </p>
          </div>

          <div className="slider-dots">
            {HERO_SLIDES.map((_, idx) => (
              <span
                key={idx}
                className={idx === heroIndex ? 'active' : ''}
                onClick={() => setHeroIndex(idx)}
              ></span>
            ))}
          </div>
        </div>

        {/* CATEGORY */}
        <div className="section-title">
          <h2>Shop by Category</h2>
          <button
            type="button"
            className="view-all"
            onClick={() => setShowAllCategories((s) => !s)}
          >
            {showAllCategories ? 'Show Less' : 'View All →'}
          </button>
        </div>

        <div className="categories">
          {CATEGORIES.map((cat) => (
            <Link to={cat.route} className="category" key={cat.name}>
              <img src={cat.image} alt={cat.name} />
              <p>{cat.name}</p>
            </Link>
          ))}
          {showAllCategories && (
            <>
              <Link to="/products/shoes" className="category">
                <img src="/home_page/image/shoes.png" alt="Shoes" />
                <p>Shoes</p>
              </Link>
              <Link to="/products/watches" className="category">
                <img src="/product/watch_image/image.png" alt="Watches" />
                <p>Watches</p>
              </Link>
              <Link to="/products/mobiles" className="category">
                <img src="/product/mobile_image/image.png" alt="Mobiles" />
                <p>Mobiles</p>
              </Link>
              <Link to="/products/laptops" className="category">
                <img src="/product/laptop_image/image.png" alt="Laptops" />
                <p>Laptops</p>
              </Link>
              <Link to="/products/bluetooth" className="category">
                <img src="/product/bluetooth_image/image.png" alt="Bluetooth" />
                <p>Bluetooth</p>
              </Link>
              <Link to="/products/sarees" className="category">
                <img src="/product/saree_image/image.png" alt="Sarees" />
                <p>Sarees</p>
              </Link>
              <Link to="/products/caps" className="category">
                <img src="/product/cap_image/image.png" alt="Caps" />
                <p>Caps</p>
              </Link>
              <Link to="/products/cargo" className="category">
                <img src="/product/cargo_image/image.png" alt="Cargo" />
                <p>Cargo</p>
              </Link>
            </>
          )}
        </div>

        {/* TRENDING PRODUCTS */}
        <div className="section-title">
          <h2>
            Trending Products{' '}
            {searchQuery && (
              <small style={{ fontSize: 13, color: '#666', fontWeight: 'normal' }}>
                ({filteredProducts.length} results for "{searchQuery}")
              </small>
            )}
          </h2>
          <Link to="/product-dashboard" className="view-all" style={{ textDecoration: 'none' }}>
            + Add Product →
          </Link>
        </div>

        <div className="shop-area">
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <p>No products matched "{searchQuery}".</p>
              <button type="button" onClick={() => setSearchQuery('')}>
                Clear Search
              </button>
            </div>
          ) : (
            <div className="products" id="productContainer">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          {/* WHY AADI */}
          <div className="why-aadi">
            <h2>Why Choose Aadi Shop?</h2>
            <div className="why-grid">
              <div className="why">
                <i className="fa-regular fa-gem"></i>
                <div>
                  <h4>Premium Quality</h4>
                  <p>Top-notch products</p>
                </div>
              </div>
              <div className="why">
                <i className="fa-solid fa-indian-rupee-sign"></i>
                <div>
                  <h4>Best Price</h4>
                  <p>Affordable fashion</p>
                </div>
              </div>
              <div className="why">
                <i className="fa-solid fa-truck"></i>
                <div>
                  <h4>Easy Order</h4>
                  <p>Fast &amp; simple process</p>
                </div>
              </div>
              <div className="why">
                <i className="fa-solid fa-headset"></i>
                <div>
                  <h4>Customer Support</h4>
                  <p>We're always here</p>
                </div>
              </div>
            </div>
          </div>

          <div className="Cereated">
            <p className="creator">
              ✦ Crafted with ❤️ by <span>Nitesh Kumar &amp; kabita</span> ✦
            </p>
          </div>
        </div>
      </section>

      <AadiAssistant onVoiceSearch={(word) => setSearchQuery(word)} />
    </StoreLayout>
  );
}
