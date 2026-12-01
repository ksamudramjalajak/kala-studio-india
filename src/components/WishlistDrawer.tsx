import React from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setWishlistOpen,
    wishlist,
    products,
    currency,
    toggleWishlist,
    addToCart,
    moveAllWishlistToCart,
    openProductModal,
  } = useStore();

  if (!isWishlistOpen) return null;

  const items = wishlist
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="drawer-backdrop" onClick={() => setWishlistOpen(false)}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title">
            <Heart size={19} />
            <span>Saved Wishlist</span>
            <span className="pill-count">{items.length}</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close wishlist"
            onClick={() => setWishlistOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-scroll">
          {items.length === 0 ? (
            <div className="empty-drawer">
              <Heart size={36} className="muted-icon" />
              <h3>No saved objects yet</h3>
              <p>Tap the heart icon on any studio piece to build your curated shortlist.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setWishlistOpen(false)}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <div className="wishlist-list">
              {items.map((prod) => (
                <div key={prod.id} className="wishlist-row">
                  <img
                    src={prod.image}
                    alt={prod.name}
                    onClick={() => {
                      setWishlistOpen(false);
                      openProductModal(prod.id);
                    }}
                  />
                  <div className="wishlist-info">
                    <strong
                      onClick={() => {
                        setWishlistOpen(false);
                        openProductModal(prod.id);
                      }}
                    >
                      {prod.name}
                    </strong>
                    <div className="muted">{prod.brand}</div>
                    <div className="wishlist-price">{formatPrice(prod.price, currency)}</div>
                  </div>
                  <div className="wishlist-actions">
                    <button
                      type="button"
                      className="btn-primary btn-xs"
                      onClick={() => addToCart(prod.id)}
                    >
                      <ShoppingBag size={13} /> Add
                    </button>
                    <button
                      type="button"
                      className="icon-btn-xs"
                      title="Remove from wishlist"
                      onClick={() => toggleWishlist(prod.id)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="drawer-footer">
            <button
              type="button"
              className="btn-primary btn-lg full-width"
              onClick={moveAllWishlistToCart}
            >
              <ShoppingBag size={17} /> Move All ({items.length}) to Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
