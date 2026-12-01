import React, { useState } from 'react';
import {
  GitCompareArrows,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Category, CurrencyCode } from '../types';

const CATEGORIES: Category[] = [
  'All',
  'Audio',
  'Workspace',
  'Watches',
  'Travel & Apparel',
  'Home & Chai',
  'Optics',
];

const CURRENCY_OPTIONS: CurrencyCode[] = ['INR', 'USD', 'EUR', 'GBP', 'AED'];

export const Header: React.FC = () => {
  const {
    filters,
    setCategory,
    theme,
    toggleTheme,
    currency,
    setCurrency,
    cartCount,
    wishlist,
    compareIds,
    user,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    setCompareOpen,
    setAccountOpen,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavCategory = (cat: Category) => {
    setCategory(cat);
    setMobileMenuOpen(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="header-left">
          <button
            type="button"
            className="icon-btn mobile-only"
            aria-label="Toggle Menu"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <a
            href="#top"
            className="brand-logo"
            onClick={(e) => {
              e.preventDefault();
              setCategory('All');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className="brand-mark">क</span>
            <span className="brand-wordmark">
              KALA<span className="brand-sub">INDIA</span>
            </span>
          </a>
        </div>

        <nav className="desktop-nav" aria-label="Primary Categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`nav-link ${filters.category === cat ? 'active' : ''}`}
              onClick={() => handleNavCategory(cat)}
            >
              {cat === 'All' ? 'Shop All' : cat}
            </button>
          ))}
          <button
            type="button"
            className="nav-link"
            onClick={() =>
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            About
          </button>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="search-trigger"
            onClick={() => setSearchOpen(true)}
            aria-label="Search products"
          >
            <Search size={16} />
            <span className="search-placeholder">Search craft & tech...</span>
            <kbd>Ctrl K</kbd>
          </button>

          <select
            className="currency-select"
            aria-label="Currency selector"
            value={currency}
            onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
          >
            {CURRENCY_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <button
            type="button"
            className="icon-btn"
            aria-label="Toggle color theme"
            onClick={toggleTheme}
            title={theme === 'light' ? 'Switch to Midnight Indigo Mode' : 'Switch to Ivory Silk Mode'}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <button
            type="button"
            className="icon-btn badge-btn"
            aria-label="Compare products"
            onClick={() => setCompareOpen(true)}
            title="Compare products"
          >
            <GitCompareArrows size={18} />
            {compareIds.length > 0 && <span className="badge-dot">{compareIds.length}</span>}
          </button>

          <button
            type="button"
            className="icon-btn badge-btn"
            aria-label="Open wishlist"
            onClick={() => setWishlistOpen(true)}
            title="Wishlist"
          >
            <Heart size={18} />
            {wishlist.length > 0 && <span className="badge-dot">{wishlist.length}</span>}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label="Account and Orders"
            onClick={() => setAccountOpen(true)}
            title={user ? `Account (${user.name})` : 'Sign In / Orders'}
          >
            <User size={18} />
          </button>

          <button
            type="button"
            className="cart-trigger"
            onClick={() => setCartOpen(true)}
            aria-label="Open shopping bag"
          >
            <ShoppingBag size={18} />
            <span className="cart-label">Bag</span>
            <span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-links">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`mobile-nav-link ${filters.category === cat ? 'active' : ''}`}
                onClick={() => handleNavCategory(cat)}
              >
                {cat === 'All' ? 'Shop All Objects' : cat}
              </button>
            ))}
            <button
              type="button"
              className="mobile-nav-link"
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              About Kala Studio
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
