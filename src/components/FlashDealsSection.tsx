import React, { useEffect, useState } from 'react';
import { Flame, ShoppingBag, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export const FlashDealsSection: React.FC = () => {
  const { products, currency, openProductModal, addToCart } = useStore();
  const [secondsLeft, setSecondsLeft] = useState(4 * 3600 + 18 * 60 + 52);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 5 * 3600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const flashProducts = products.filter((p) => p.isFlashDeal);
  if (flashProducts.length === 0) return null;

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <section className="flash-section" id="flash-deals">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow flash-eyebrow">
              <Flame size={14} /> LIMITED ARCHIVE DROP
            </span>
            <h2 className="section-title">Flash Studio Deals</h2>
          </div>

          <div className="countdown-box">
            <span className="countdown-label">Ends in</span>
            <div className="countdown-blocks">
              <span>{hrs}h</span>:<span>{mins}m</span>:<span>{secs}s</span>
            </div>
          </div>
        </div>

        <div className="flash-grid">
          {flashProducts.map((product) => {
            const discountPct = product.originalPrice
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : 0;
            const soldPct = product.flashSoldPercent ?? 72;

            return (
              <div
                key={product.id}
                className="flash-card"
                onClick={() => openProductModal(product.id)}
              >
                <div className="flash-thumb-wrap">
                  <img src={product.image} alt={product.name} />
                  {discountPct > 0 && <span className="discount-badge">-{discountPct}%</span>}
                </div>

                <div className="flash-body">
                  <div className="flash-meta">
                    <span className="flash-brand">{product.brand}</span>
                    <span className="rating-inline">
                      <Star size={12} fill="currentColor" /> {product.rating}
                    </span>
                  </div>
                  <h3 className="flash-title">{product.name}</h3>

                  <div className="flash-price-row">
                    <span className="price-now">{formatPrice(product.price, currency)}</span>
                    {product.originalPrice && (
                      <span className="price-old">
                        {formatPrice(product.originalPrice, currency)}
                      </span>
                    )}
                  </div>

                  <div className="stock-meter">
                    <div className="stock-meter-bar">
                      <div className="stock-meter-fill" style={{ width: `${soldPct}%` }} />
                    </div>
                    <div className="stock-meter-text">
                      <span>{soldPct}% claimed</span>
                      <span>{product.stock} left</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="btn-primary btn-sm full-width"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product.id);
                    }}
                  >
                    <ShoppingBag size={14} /> Quick Add
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
