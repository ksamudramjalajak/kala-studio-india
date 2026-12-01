import React, { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

const FREE_SHIPPING_THRESHOLD = 2999;

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setCartOpen,
    setCheckoutOpen,
    cart,
    savedForLater,
    products,
    currency,
    cartSubtotal,
    appliedCoupon,
    discountAmount,
    giftWrap,
    setGiftWrap,
    orderNote,
    setOrderNote,
    updateCartQty,
    removeFromCart,
    saveItemForLater,
    moveSavedToCart,
    removeSavedItem,
    applyCoupon,
    removeCoupon,
    addToCart,
    openProductModal,
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  if (!isCartOpen) return null;

  const progressPct = Math.min(100, Math.round((cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const amountLeft = Math.max(0, FREE_SHIPPING_THRESHOLD - cartSubtotal);
  const giftCost = giftWrap && cart.length > 0 ? 199 : 0;
  const estTotal = Math.max(0, cartSubtotal - discountAmount + giftCost);

  const inCartIds = new Set(cart.map((c) => c.productId));
  const upsells = products.filter((p) => !inCartIds.has(p.id) && p.stock > 0).slice(0, 2);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = applyCoupon(promoInput);
    setPromoMsg({ ok: res.ok, text: res.message });
    if (res.ok) setPromoInput('');
  };

  return (
    <div className="drawer-backdrop" onClick={() => setCartOpen(false)}>
      <aside className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title">
            <ShoppingBag size={19} />
            <span>Your Bag</span>
            <span className="pill-count">{cart.reduce((s, i) => s + i.quantity, 0)}</span>
          </div>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close bag"
            onClick={() => setCartOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <div className="shipping-progress-box">
          <div className="shipping-progress-text">
            <Truck size={15} />
            {amountLeft === 0 || appliedCoupon?.type === 'freeship' ? (
              <span>
                You unlocked <strong>Free Pan-India Express Shipping</strong>!
              </span>
            ) : (
              <span>
                Add <strong>{formatPrice(amountLeft, currency)}</strong> more for Free Express
                Shipping
              </span>
            )}
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${appliedCoupon?.type === 'freeship' ? 100 : progressPct}%`,
              }}
            />
          </div>
        </div>

        <div className="drawer-scroll">
          {cart.length === 0 ? (
            <div className="empty-drawer">
              <ShoppingBag size={36} className="muted-icon" />
              <h3>Your bag is empty</h3>
              <p>Explore our Indian studio collection or restore saved items below.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => setCartOpen(false)}
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              <div className="cart-items-list">
                {cart.map((item) => {
                  const prod = products.find((p) => p.id === item.productId);
                  if (!prod) return null;
                  return (
                    <div key={item.key} className="cart-item-row">
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="cart-thumb"
                        onClick={() => {
                          setCartOpen(false);
                          openProductModal(prod.id);
                        }}
                      />
                      <div className="cart-item-info">
                        <div className="cart-item-top">
                          <strong
                            className="cart-item-name"
                            onClick={() => {
                              setCartOpen(false);
                              openProductModal(prod.id);
                            }}
                          >
                            {prod.name}
                          </strong>
                          <button
                            type="button"
                            className="icon-btn-xs"
                            title="Remove"
                            onClick={() => removeFromCart(item.key)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        <div className="cart-item-variant">
                          {item.color} · {item.size}
                        </div>

                        <div className="cart-item-bottom">
                          <div className="qty-stepper-sm">
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, item.quantity - 1)}
                            >
                              <Minus size={12} />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateCartQty(item.key, item.quantity + 1)}
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <button
                            type="button"
                            className="save-later-link"
                            onClick={() => saveItemForLater(item.key)}
                          >
                            <Bookmark size={12} /> Save for later
                          </button>

                          <strong className="cart-line-price">
                            {formatPrice(prod.price * item.quantity, currency)}
                          </strong>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="cart-extras-box">
                <label className="checkbox-row">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                  />
                  <Gift size={15} />
                  <span>
                    Handloom Silk Potli & Brass Box (+{formatPrice(199, currency)})
                  </span>
                </label>
                <input
                  type="text"
                  className="note-input"
                  placeholder="Add an optional gift note or GSTIN / delivery note..."
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                />
              </div>

              <div className="coupon-box">
                <form className="coupon-form" onSubmit={handleApplyPromo}>
                  <div className="input-with-icon flex-1">
                    <Tag size={14} />
                    <input
                      type="text"
                      placeholder="Promo code (try NAMASTE15)"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn-secondary btn-sm">
                    Apply
                  </button>
                </form>

                {!appliedCoupon && (
                  <div className="quick-promos">
                    <span className="muted">Quick apply:</span>
                    {['NAMASTE15', 'FESTIVE500', 'FREESHIP'].map((code) => (
                      <button
                        key={code}
                        type="button"
                        className="promo-pill"
                        onClick={() => {
                          const r = applyCoupon(code);
                          setPromoMsg({ ok: r.ok, text: r.message });
                        }}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                )}

                {appliedCoupon && (
                  <div className="applied-coupon-tag">
                    <span>
                      <strong>{appliedCoupon.code}</strong> — {appliedCoupon.description}
                    </span>
                    <button type="button" onClick={removeCoupon}>
                      <X size={14} />
                    </button>
                  </div>
                )}

                {promoMsg && !appliedCoupon && (
                  <p className={`promo-msg ${promoMsg.ok ? 'ok' : 'err'}`}>{promoMsg.text}</p>
                )}
              </div>
            </>
          )}

          {savedForLater.length > 0 && (
            <div className="saved-section">
              <div className="saved-title">Saved for Later ({savedForLater.length})</div>
              {savedForLater.map((item) => {
                const prod = products.find((p) => p.id === item.productId);
                if (!prod) return null;
                return (
                  <div key={item.key} className="saved-row">
                    <img src={prod.image} alt={prod.name} />
                    <div className="saved-info">
                      <strong>{prod.name}</strong>
                      <span>
                        {formatPrice(prod.price, currency)} · {item.color}
                      </span>
                    </div>
                    <div className="saved-actions">
                      <button
                        type="button"
                        className="btn-secondary btn-xs"
                        onClick={() => moveSavedToCart(item.key)}
                      >
                        Move to Bag
                      </button>
                      <button
                        type="button"
                        className="icon-btn-xs"
                        onClick={() => removeSavedItem(item.key)}
                      >
                        <X size={13} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {upsells.length > 0 && (
            <div className="upsell-section">
              <div className="upsell-title">
                <Sparkles size={13} /> Complete Your Studio
              </div>
              <div className="upsell-grid">
                {upsells.map((u) => (
                  <div key={u.id} className="upsell-card">
                    <img src={u.image} alt={u.name} />
                    <div className="upsell-info">
                      <div className="upsell-name">{u.name}</div>
                      <div className="upsell-price">{formatPrice(u.price, currency)}</div>
                    </div>
                    <button
                      type="button"
                      className="btn-secondary btn-xs"
                      onClick={() => addToCart(u.id)}
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="summary-lines">
              <div className="summary-line">
                <span>Subtotal</span>
                <span>{formatPrice(cartSubtotal, currency)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="summary-line discount">
                  <span>Discount ({appliedCoupon?.code})</span>
                  <span>-{formatPrice(discountAmount, currency)}</span>
                </div>
              )}
              {giftWrap && (
                <div className="summary-line">
                  <span>Silk Potli Gift Box</span>
                  <span>{formatPrice(199, currency)}</span>
                </div>
              )}
              <div className="summary-line total">
                <span>Estimated Total</span>
                <span>{formatPrice(estTotal, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              className="btn-primary btn-lg full-width"
              onClick={() => {
                setCartOpen(false);
                setCheckoutOpen(true);
              }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={17} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
