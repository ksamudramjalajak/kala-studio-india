import React from 'react';
import { Clock, ShoppingBag } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export const RecentlyViewed: React.FC = () => {
  const { recentlyViewed, products, currency, openProductModal, addToCart } = useStore();

  const items = recentlyViewed
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  if (items.length === 0) return null;

  return (
    <section className="recent-section">
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="section-eyebrow">
              <Clock size={13} /> YOUR STUDIO HISTORY
            </span>
            <h2 className="section-title">Recently Viewed</h2>
          </div>
        </div>

        <div className="recent-rail">
          {items.map((prod) => (
            <div
              key={prod.id}
              className="recent-card"
              onClick={() => openProductModal(prod.id)}
            >
              <img src={prod.image} alt={prod.name} />
              <div className="recent-card-body">
                <span className="muted">{prod.brand}</span>
                <strong>{prod.name}</strong>
                <div className="recent-card-bottom">
                  <span>{formatPrice(prod.price, currency)}</span>
                  <button
                    type="button"
                    className="icon-btn-sm"
                    title="Quick Add"
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(prod.id);
                    }}
                  >
                    <ShoppingBag size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
