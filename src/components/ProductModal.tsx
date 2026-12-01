import React, { useEffect, useState } from 'react';
import {
  Check,
  GitCompareArrows,
  Heart,
  Minus,
  Plus,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Star,
  ThumbsUp,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export const ProductModal: React.FC = () => {
  const {
    products,
    activeProductId,
    closeProductModal,
    currency,
    wishlist,
    toggleWishlist,
    compareIds,
    toggleCompare,
    addToCart,
    setCartOpen,
    setCheckoutOpen,
    addReview,
    toggleHelpfulReview,
    showToast,
  } = useStore();

  const product = products.find((p) => p.id === activeProductId);

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'shipping' | 'reviews'>(
    'overview'
  );
  const [pinCode, setPinCode] = useState('560038');

  const [showReviewForm, setShowReviewForm] = useState(false);
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revTitle, setRevTitle] = useState('');
  const [revComment, setRevComment] = useState('');

  useEffect(() => {
    if (product) {
      setActiveImgIdx(0);
      setSelectedColor(product.colors[0]?.name ?? 'Standard');
      setSelectedSize(product.sizes[0] ?? 'Standard');
      setQty(1);
      setActiveTab('overview');
      setShowReviewForm(false);
    }
  }, [product?.id]);

  if (!product) return null;

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleBuyNow = () => {
    addToCart(product.id, selectedColor, selectedSize, qty);
    closeProductModal();
    setCartOpen(false);
    setCheckoutOpen(true);
  };

  const handlePublishReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revTitle.trim() || !revComment.trim()) return;
    addReview(product.id, {
      author: revName.trim(),
      rating: revRating,
      title: revTitle.trim(),
      comment: revComment.trim(),
    });
    setRevName('');
    setRevTitle('');
    setRevComment('');
    setRevRating(5);
    setShowReviewForm(false);
  };

  const ratingBars = [5, 4, 3, 2, 1].map((stars) => {
    const count = product.reviews.filter((r) => r.rating === stars).length;
    const basePct =
      stars === 5 ? 82 : stars === 4 ? 14 : stars === 3 ? 3 : stars === 2 ? 1 : 0;
    const pct =
      product.reviews.length > 0
        ? Math.max(basePct, Math.round((count / product.reviews.length) * 100))
        : basePct;
    return { stars, pct: Math.min(100, pct) };
  });

  return (
    <div className="modal-backdrop" onClick={closeProductModal}>
      <div className="product-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close product details"
          onClick={closeProductModal}
        >
          <X size={20} />
        </button>

        <div className="product-modal-grid">
          <div className="pm-gallery">
            <div className="pm-main-image-wrap">
              <img
                src={product.gallery[activeImgIdx] ?? product.image}
                alt={product.name}
                className="pm-main-image"
              />
              {discountPct > 0 && <span className="discount-badge">-{discountPct}%</span>}
            </div>

            {product.gallery.length > 1 && (
              <div className="pm-thumbs">
                {product.gallery.map((src, idx) => (
                  <button
                    key={src + idx}
                    type="button"
                    className={`pm-thumb-btn ${idx === activeImgIdx ? 'active' : ''}`}
                    onClick={() => setActiveImgIdx(idx)}
                  >
                    <img src={src} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="pm-details">
            <div className="pm-breadcrumb">
              <span>{product.category}</span> · <span>{product.brand}</span> ·{' '}
              <span className="sku-code">{product.sku}</span>
            </div>

            <h2 className="pm-title">{product.name}</h2>
            <p className="pm-subtitle">{product.subtitle}</p>

            <div className="pm-rating-row">
              <div className="stars-row">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    size={15}
                    fill={n <= Math.round(product.rating) ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
              <strong>{product.rating.toFixed(1)}</strong>
              <button
                type="button"
                className="text-link"
                onClick={() => setActiveTab('reviews')}
              >
                ({product.reviewCount} verified reviews)
              </button>
            </div>

            <div className="pm-price-box">
              <span className="pm-price">{formatPrice(product.price, currency)}</span>
              {product.originalPrice && (
                <span className="pm-original-price">
                  {formatPrice(product.originalPrice, currency)}
                </span>
              )}
              <span className={`stock-pill ${product.stock <= 6 ? 'low' : ''}`}>
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of Stock'}
              </span>
            </div>

            <div className="pm-option-group">
              <div className="pm-option-label">
                Finish: <strong>{selectedColor}</strong>
              </div>
              <div className="pm-swatches">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    className={`pm-swatch-btn ${selectedColor === c.name ? 'active' : ''}`}
                    onClick={() => setSelectedColor(c.name)}
                  >
                    <span className="swatch-dot-lg" style={{ backgroundColor: c.hex }} />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="pm-option-group">
              <div className="pm-option-label">
                {product.sizeLabel}: <strong>{selectedSize}</strong>
              </div>
              <div className="pm-sizes">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    className={`size-pill ${selectedSize === sz ? 'active' : ''}`}
                    onClick={() => setSelectedSize(sz)}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div className="pm-buy-row">
              <div className="qty-stepper">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  <Minus size={15} />
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                >
                  <Plus size={15} />
                </button>
              </div>

              <button
                type="button"
                className="btn-primary flex-1"
                disabled={product.stock <= 0}
                onClick={() => {
                  addToCart(product.id, selectedColor, selectedSize, qty);
                  setCartOpen(true);
                  closeProductModal();
                }}
              >
                <ShoppingBag size={17} /> Add to Bag
              </button>

              <button
                type="button"
                className="btn-secondary"
                disabled={product.stock <= 0}
                onClick={handleBuyNow}
              >
                Buy Now
              </button>
            </div>

            <div className="pm-utility-row">
              <button
                type="button"
                className={`utility-btn ${isWishlisted ? 'active' : ''}`}
                onClick={() => toggleWishlist(product.id)}
              >
                <Heart size={15} fill={isWishlisted ? 'currentColor' : 'none'} />
                {isWishlisted ? 'Saved in Wishlist' : 'Save to Wishlist'}
              </button>

              <button
                type="button"
                className={`utility-btn ${isCompared ? 'active' : ''}`}
                onClick={() => toggleCompare(product.id)}
              >
                <GitCompareArrows size={15} />
                {isCompared ? 'In Compare List' : 'Compare'}
              </button>

              <button
                type="button"
                className="utility-btn"
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href).catch(() => {});
                  showToast('Product link copied to clipboard', 'info');
                }}
              >
                <Share2 size={15} /> Share
              </button>
            </div>

            <div className="pm-tabs">
              {(['overview', 'specs', 'shipping', 'reviews'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`pm-tab-btn ${activeTab === t ? 'active' : ''}`}
                  onClick={() => setActiveTab(t)}
                >
                  {t === 'overview' && 'Overview'}
                  {t === 'specs' && 'Specifications'}
                  {t === 'shipping' && 'Pan-India Delivery'}
                  {t === 'reviews' && `Reviews (${product.reviewCount})`}
                </button>
              ))}
            </div>

            <div className="pm-tab-panel">
              {activeTab === 'overview' && (
                <div>
                  <p className="pm-desc">{product.description}</p>
                  <ul className="pm-highlights">
                    {product.highlights.map((h) => (
                      <li key={h}>
                        <Check size={15} /> <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'specs' && (
                <table className="specs-table">
                  <tbody>
                    {Object.entries(product.specs).map(([k, v]) => (
                      <tr key={k}>
                        <th>{k}</th>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {activeTab === 'shipping' && (
                <div className="shipping-estimator">
                  <div className="est-input-row">
                    <label htmlFor="pin-est">Check delivery for Indian PIN Code:</label>
                    <input
                      id="pin-est"
                      type="text"
                      value={pinCode}
                      onChange={(e) => setPinCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      maxLength={6}
                    />
                  </div>
                  <div className="est-cards">
                    <div className="est-card">
                      <Truck size={16} />
                      <div>
                        <strong>BlueDart / Delhivery Air (2 Days)</strong>
                        <p>
                          {product.price >= 2999
                            ? 'FREE Express Delivery'
                            : formatPrice(299, currency)}{' '}
                          to PIN {pinCode || '560038'}
                        </p>
                      </div>
                    </div>
                    <div className="est-card">
                      <ShieldCheck size={16} />
                      <div>
                        <strong>30-Day Home Trial & COD</strong>
                        <p>GST invoice included · Free pickup returns.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="reviews-panel">
                  <div className="reviews-summary">
                    <div className="reviews-score-big">
                      <div className="big-num">{product.rating.toFixed(1)}</div>
                      <div className="muted">out of 5.0</div>
                    </div>
                    <div className="rating-bars">
                      {ratingBars.map((rb) => (
                        <div key={rb.stars} className="rating-bar-row">
                          <span>{rb.stars}★</span>
                          <div className="rating-bar-track">
                            <div className="rating-bar-fill" style={{ width: `${rb.pct}%` }} />
                          </div>
                          <span>{rb.pct}%</span>
                        </div>
                      ))}
                    </div>
                    <button
                      type="button"
                      className="btn-secondary btn-sm"
                      onClick={() => setShowReviewForm((v) => !v)}
                    >
                      {showReviewForm ? 'Cancel' : 'Write a Review'}
                    </button>
                  </div>

                  {showReviewForm && (
                    <form className="review-form" onSubmit={handlePublishReview}>
                      <div className="review-form-row">
                        <input
                          type="text"
                          required
                          placeholder="Your Name"
                          value={revName}
                          onChange={(e) => setRevName(e.target.value)}
                        />
                        <select
                          value={revRating}
                          onChange={(e) => setRevRating(Number(e.target.value))}
                        >
                          <option value={5}>5 Stars — Exceptional</option>
                          <option value={4}>4 Stars — Very Good</option>
                          <option value={3}>3 Stars — Solid</option>
                          <option value={2}>2 Stars — Fair</option>
                          <option value={1}>1 Star — Poor</option>
                        </select>
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="Review headline"
                        value={revTitle}
                        onChange={(e) => setRevTitle(e.target.value)}
                      />
                      <textarea
                        required
                        rows={3}
                        placeholder="Share your experience with craftsmanship, ergonomics, or sound..."
                        value={revComment}
                        onChange={(e) => setRevComment(e.target.value)}
                      />
                      <button type="submit" className="btn-primary btn-sm">
                        Publish Verified Review
                      </button>
                    </form>
                  )}

                  <div className="reviews-list">
                    {product.reviews.map((rev) => (
                      <div key={rev.id} className="review-item">
                        <div className="review-item-head">
                          <div>
                            <strong>{rev.author}</strong>{' '}
                            {rev.verified && <span className="verified-tag">Verified Buyer</span>}
                          </div>
                          <span className="muted">{rev.date}</span>
                        </div>
                        <div className="stars-row-sm">
                          {[1, 2, 3, 4, 5].map((n) => (
                            <Star
                              key={n}
                              size={12}
                              fill={n <= rev.rating ? 'currentColor' : 'none'}
                            />
                          ))}
                          <strong className="rev-title">{rev.title}</strong>
                        </div>
                        <p className="rev-comment">{rev.comment}</p>
                        <button
                          type="button"
                          className={`helpful-btn ${rev.voted ? 'voted' : ''}`}
                          onClick={() => toggleHelpfulReview(product.id, rev.id)}
                        >
                          <ThumbsUp size={12} /> Helpful ({rev.helpful})
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
