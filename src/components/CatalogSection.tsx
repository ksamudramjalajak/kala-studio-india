import React, { useState } from 'react';
import {
  GitCompareArrows,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Category, SortOption } from '../types';
import { formatPrice } from '../utils/currency';
import { ProductCard } from './ProductCard';

const CATEGORIES: Category[] = [
  'All',
  'Audio',
  'Workspace',
  'Watches',
  'Travel & Apparel',
  'Home & Chai',
  'Optics',
];

const COLOR_FILTERS = [
  { label: 'Titanium / Silver', value: 'Titanium', hex: '#9A9790' },
  { label: 'Black / Obsidian', value: 'Black', hex: '#232325' },
  { label: 'Olive / Sage', value: 'Olive', hex: '#556352' },
  { label: 'Sand / Ivory', value: 'Sand', hex: '#D4C8B8' },
  { label: 'Amber / Tortoise', value: 'Tortoise', hex: '#6E4726' },
];

export const CatalogSection: React.FC = () => {
  const {
    filteredProducts,
    filters,
    setFilters,
    resetFilters,
    currency,
    compareIds,
    setCompareOpen,
  } = useStore();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.search !== '' ||
    filters.minPrice > 0 ||
    filters.maxPrice < 100000 ||
    filters.minRating > 0 ||
    filters.color !== '' ||
    filters.inStockOnly ||
    filters.onSaleOnly;

  return (
    <section className="catalog-section" id="catalog">
      <div className="container">
        <div className="section-header-row catalog-top-header">
          <div>
            <span className="section-eyebrow">CURATED INDIAN COLLECTION</span>
            <h2 className="section-title">Atelier Objects & Essentials</h2>
          </div>

          <div className="catalog-toolbar">
            <button
              type="button"
              className="btn-secondary btn-sm mobile-filter-btn"
              onClick={() => setMobileFiltersOpen(true)}
            >
              <SlidersHorizontal size={15} /> Filters
            </button>

            <div className="sort-wrap">
              <label htmlFor="sort-select" className="sr-only">
                Sort products
              </label>
              <select
                id="sort-select"
                className="sort-select"
                value={filters.sortBy}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, sortBy: e.target.value as SortOption }))
                }
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Arrivals</option>
                <option value="discount">Biggest Savings</option>
              </select>
            </div>

            <div className="view-toggle" role="group" aria-label="View mode">
              <button
                type="button"
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                aria-label="Grid view"
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                aria-label="List view"
                onClick={() => setViewMode('list')}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        {hasActiveFilters && (
          <div className="active-filters-bar">
            <span className="active-count">
              Showing {filteredProducts.length} result{filteredProducts.length === 1 ? '' : 's'}
            </span>
            {filters.category !== 'All' && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => setFilters((p) => ({ ...p, category: 'All' }))}
              >
                {filters.category} <X size={12} />
              </button>
            )}
            {filters.search && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => setFilters((p) => ({ ...p, search: '' }))}
              >
                "{filters.search}" <X size={12} />
              </button>
            )}
            {filters.maxPrice < 100000 && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => setFilters((p) => ({ ...p, maxPrice: 100000 }))}
              >
                Under {formatPrice(filters.maxPrice, currency)} <X size={12} />
              </button>
            )}
            {filters.minRating > 0 && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => setFilters((p) => ({ ...p, minRating: 0 }))}
              >
                {filters.minRating}+ Stars <X size={12} />
              </button>
            )}
            {filters.color && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => setFilters((p) => ({ ...p, color: '' }))}
              >
                Tone: {filters.color} <X size={12} />
              </button>
            )}
            {filters.onSaleOnly && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => setFilters((p) => ({ ...p, onSaleOnly: false }))}
              >
                Festive Offers <X size={12} />
              </button>
            )}
            {filters.inStockOnly && (
              <button
                type="button"
                className="filter-chip"
                onClick={() => setFilters((p) => ({ ...p, inStockOnly: false }))}
              >
                In Stock Only <X size={12} />
              </button>
            )}
            <button type="button" className="text-link" onClick={resetFilters}>
              Clear all
            </button>
          </div>
        )}

        <div className="catalog-layout">
          <aside className={`filters-sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
            <div className="sidebar-mobile-head">
              <strong>Filter Collection</strong>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileFiltersOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="filter-group">
              <label className="filter-label" htmlFor="sidebar-search">
                Keyword
              </label>
              <div className="input-with-icon">
                <Search size={15} />
                <input
                  id="sidebar-search"
                  type="text"
                  placeholder="Filter by name, city, brand..."
                  value={filters.search}
                  onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
                />
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-label">Category</div>
              <div className="filter-radio-list">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-cat-btn ${filters.category === cat ? 'active' : ''}`}
                    onClick={() => setFilters((p) => ({ ...p, category: cat }))}
                  >
                    <span>{cat}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-label-row">
                <span className="filter-label">Max Price</span>
                <span className="filter-value">{formatPrice(filters.maxPrice, currency)}</span>
              </div>
              <input
                type="range"
                min={5000}
                max={100000}
                step={2500}
                value={filters.maxPrice}
                onChange={(e) =>
                  setFilters((p) => ({ ...p, maxPrice: Number(e.target.value) }))
                }
                className="range-slider"
              />
              <div className="range-bounds">
                <span>{formatPrice(5000, currency)}</span>
                <span>{formatPrice(100000, currency)}</span>
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-label">Minimum Rating</div>
              <div className="rating-filter-btns">
                {[0, 4.5, 4.8, 4.9].map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`rating-chip ${filters.minRating === r ? 'active' : ''}`}
                    onClick={() => setFilters((p) => ({ ...p, minRating: r }))}
                  >
                    {r === 0 ? (
                      'All'
                    ) : (
                      <>
                        <Star size={12} fill="currentColor" /> {r}+
                      </>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-label">Finish / Color Tone</div>
              <div className="color-filter-list">
                {COLOR_FILTERS.map((cf) => (
                  <button
                    key={cf.value}
                    type="button"
                    className={`color-filter-btn ${filters.color === cf.value ? 'active' : ''}`}
                    onClick={() =>
                      setFilters((p) => ({
                        ...p,
                        color: p.color === cf.value ? '' : cf.value,
                      }))
                    }
                    title={cf.label}
                  >
                    <span className="color-circle" style={{ backgroundColor: cf.hex }} />
                    <span>{cf.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <div className="filter-label">Availability & Offers</div>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={filters.onSaleOnly}
                  onChange={(e) => setFilters((p) => ({ ...p, onSaleOnly: e.target.checked }))}
                />
                <span>Festive Offers / On Sale</span>
              </label>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={filters.inStockOnly}
                  onChange={(e) => setFilters((p) => ({ ...p, inStockOnly: e.target.checked }))}
                />
                <span>In Stock & Ready to Dispatch</span>
              </label>
            </div>

            {hasActiveFilters && (
              <button type="button" className="btn-secondary btn-sm full-width" onClick={resetFilters}>
                Reset All Filters
              </button>
            )}
          </aside>

          <div className="catalog-main">
            {filteredProducts.length === 0 ? (
              <div className="empty-catalog-state">
                <h3>No matching objects found</h3>
                <p>Try widening your price range or clearing a filter to see more studio objects.</p>
                <button type="button" className="btn-primary" onClick={resetFilters}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className={viewMode === 'grid' ? 'products-grid' : 'products-list'}>
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {compareIds.length > 0 && (
        <div className="compare-floating-bar">
          <GitCompareArrows size={16} />
          <span>
            <strong>{compareIds.length}</strong> / 4 items selected to compare
          </span>
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={() => setCompareOpen(true)}
          >
            Compare Now
          </button>
        </div>
      )}
    </section>
  );
};
