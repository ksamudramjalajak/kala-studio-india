import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, ShoppingBag, TrendingUp, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

const TRENDING_TAGS = ['Swara', 'Jaipur', 'Chikmagalur', 'Chakra', 'Monsoon', 'Darshan'];

export const SearchModal: React.FC = () => {
  const {
    isSearchOpen,
    setSearchOpen,
    products,
    currency,
    openProductModal,
    addToCart,
    setFilters,
  } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 5);
    return products.filter((p) => {
      const hay = `${p.name} ${p.subtitle} ${p.brand} ${p.category} ${p.description}`.toLowerCase();
      return hay.includes(q);
    });
  }, [products, query]);

  if (!isSearchOpen) return null;

  const applyToCatalog = () => {
    setFilters((prev) => ({ ...prev, search: query }));
    setSearchOpen(false);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="modal-backdrop" onClick={() => setSearchOpen(false)}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-input-row">
          <Search size={18} className="muted-icon" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') applyToCatalog();
            }}
            placeholder="Search Swara headphones, Jaipur watch, Moradabad lamp..."
          />
          {query && (
            <button type="button" className="icon-btn" onClick={() => setQuery('')}>
              <X size={16} />
            </button>
          )}
          <button
            type="button"
            className="btn-ghost btn-sm"
            onClick={() => setSearchOpen(false)}
          >
            Esc
          </button>
        </div>

        <div className="search-trending">
          <span className="trending-label">
            <TrendingUp size={13} /> Trending across India:
          </span>
          <div className="trending-chips">
            {TRENDING_TAGS.map((tag) => (
              <button
                key={tag}
                type="button"
                className="chip"
                onClick={() => setQuery(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        <div className="search-results-list">
          <div className="search-results-header">
            <span>
              {query ? `${results.length} matching objects` : 'Curated Indian Studio Objects'}
            </span>
            {query && results.length > 0 && (
              <button type="button" className="text-link" onClick={applyToCatalog}>
                View all in catalog <ArrowRight size={13} />
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="empty-state-compact">
              <p>No products matched "{query}".</p>
              <button type="button" className="btn-secondary btn-sm" onClick={() => setQuery('')}>
                Clear search
              </button>
            </div>
          ) : (
            results.slice(0, 6).map((product) => (
              <div
                key={product.id}
                className="search-result-row"
                onClick={() => {
                  setSearchOpen(false);
                  openProductModal(product.id);
                }}
              >
                <img src={product.image} alt={product.name} className="search-thumb" />
                <div className="search-row-info">
                  <div className="search-row-title">{product.name}</div>
                  <div className="search-row-sub">
                    {product.brand} · {product.category}
                  </div>
                </div>
                <div className="search-row-right">
                  <span className="search-row-price">
                    {formatPrice(product.price, currency)}
                  </span>
                  <button
                    type="button"
                    className="icon-btn"
                    title="Quick add to bag"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product.id);
                    }}
                  >
                    <ShoppingBag size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
