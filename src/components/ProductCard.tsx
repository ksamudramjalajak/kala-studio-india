import React, { useState } from 'react';
import { Eye, GitCompareArrows, Heart, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { formatPrice } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  viewMode: 'grid' | 'list';
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, viewMode }) => {
  const {
    currency,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
    addToCart,
    openProductModal,
  } = useStore();

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const selectedColor = product.colors[selectedColorIdx]?.name ?? 'Standard';
  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <article
      className={`product-card ${viewMode === 'list' ? 'product-card-list' : ''}`}
      onClick={() => openProductModal(product.id)}
    >
      <div className="product-media">
        <img src={product.image} alt={product.name} loading="lazy" />

        <div className="product-badges">
          {product.badge && (
            <span className={`prod-badge badge-${product.badge.toLowerCase().replace(' ', '-')}`}>
              {product.badge}
            </span>
          )}
          {discountPct > 0 && <span className="prod-badge badge-save">Save {discountPct}%</span>}
        </div>

        <div className="product-floating-actions">
          <button
            type="button"
            className={`float-action-btn ${isWishlisted ? 'active-heart' : ''}`}
            aria-label="Toggle wishlist"
            title={isWishlisted ? 'Remove from Wishlist' : 'Save to Wishlist'}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
            }}
          >
            <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            className={`float-action-btn ${isCompared ? 'active-compare' : ''}`}
            aria-label="Compare product"
            title="Compare product"
            onClick={(e) => {
              e.stopPropagation();
              toggleCompare(product.id);
            }}
          >
            <GitCompareArrows size={16} />
          </button>

          <button
            type="button"
            className="float-action-btn"
            aria-label="Quick view"
            title="Quick View"
            onClick={(e) => {
              e.stopPropagation();
              openProductModal(product.id);
            }}
          >
            <Eye size={16} />
          </button>
        </div>

        {viewMode === 'grid' && (
          <div className="quick-add-overlay">
            <button
              type="button"
              className="btn-primary btn-sm full-width"
              disabled={product.stock <= 0}
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product.id, selectedColor, product.sizes[0]);
              }}
            >
              <ShoppingBag size={14} />
              {product.stock > 0 ? `Add · ${selectedColor}` : 'Out of Stock'}
            </button>
          </div>
        )}
      </div>

      <div className="product-body">
        <div className="product-top-meta">
          <span className="product-brand">{product.brand}</span>
          <span className="product-rating">
            <Star size={13} fill="currentColor" />
            <strong>{product.rating.toFixed(1)}</strong>
            <span className="muted">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="product-title">{product.name}</h3>
        <p className="product-subtitle">{product.subtitle}</p>

        {viewMode === 'list' && (
          <p className="product-list-desc">{product.description}</p>
        )}

        <div className="product-swatches" onClick={(e) => e.stopPropagation()}>
          {product.colors.map((c, idx) => (
            <button
              key={c.name}
              type="button"
              className={`swatch-dot ${idx === selectedColorIdx ? 'selected' : ''}`}
              style={{ backgroundColor: c.hex }}
              title={c.name}
              aria-label={`Select color ${c.name}`}
              onClick={() => setSelectedColorIdx(idx)}
            />
          ))}
          <span className="swatch-name">{selectedColor}</span>
        </div>

        <div className="product-footer-row">
          <div className="price-cluster">
            <span className="price-now">{formatPrice(product.price, currency)}</span>
            {product.originalPrice && (
              <span className="price-old">{formatPrice(product.originalPrice, currency)}</span>
            )}
          </div>

          <span className={`stock-pill ${product.stock <= 6 ? 'low' : ''}`}>
            {product.stock === 0
              ? 'Sold Out'
              : product.stock <= 6
              ? `Only ${product.stock} left`
              : 'In Stock'}
          </span>
        </div>

        {viewMode === 'list' && (
          <div className="list-cta-row">
            <button
              type="button"
              className="btn-primary btn-sm"
              disabled={product.stock <= 0}
              onClick={(e) => {
                e.stopPropagation();
                addToCart(product.id, selectedColor, product.sizes[0]);
              }}
            >
              <ShoppingBag size={14} /> Add to Bag
            </button>
            <button
              type="button"
              className="btn-secondary btn-sm"
              onClick={(e) => {
                e.stopPropagation();
                openProductModal(product.id);
              }}
            >
              View Details
            </button>
          </div>
        )}
      </div>
    </article>
  );
};
