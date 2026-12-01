import React, { useState } from 'react';
import { GitCompareArrows, ShoppingBag, Star, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';

export const CompareModal: React.FC = () => {
  const {
    isCompareOpen,
    setCompareOpen,
    compareIds,
    products,
    currency,
    toggleCompare,
    clearCompare,
    addToCart,
    openProductModal,
  } = useStore();

  const [highlightDiff, setHighlightDiff] = useState(true);

  if (!isCompareOpen) return null;

  const items = compareIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const allSpecKeys = Array.from(
    new Set(items.flatMap((p) => Object.keys(p.specs)))
  );

  return (
    <div className="modal-backdrop" onClick={() => setCompareOpen(false)}>
      <div className="compare-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top-bar">
          <div className="modal-title-group">
            <GitCompareArrows size={19} />
            <h3>Side-by-Side Comparison ({items.length}/4)</h3>
          </div>
          <div className="modal-top-actions">
            {items.length > 1 && (
              <label className="checkbox-row-sm">
                <input
                  type="checkbox"
                  checked={highlightDiff}
                  onChange={(e) => setHighlightDiff(e.target.checked)}
                />
                <span>Highlight differences</span>
              </label>
            )}
            {items.length > 0 && (
              <button type="button" className="btn-ghost btn-sm" onClick={clearCompare}>
                Clear All
              </button>
            )}
            <button type="button" className="icon-btn" onClick={() => setCompareOpen(false)}>
              <X size={20} />
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="empty-state-compact">
            <GitCompareArrows size={34} className="muted-icon" />
            <h4>No objects selected for comparison</h4>
            <p>Click the compare icon on up to 4 product cards to inspect specs side-by-side.</p>
          </div>
        ) : (
          <div className="compare-table-wrap">
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Object</th>
                  {items.map((item) => (
                    <th key={item.id}>
                      <div className="compare-prod-head">
                        <button
                          type="button"
                          className="compare-remove"
                          title="Remove"
                          onClick={() => toggleCompare(item.id)}
                        >
                          <Trash2 size={13} />
                        </button>
                        <img
                          src={item.image}
                          alt={item.name}
                          onClick={() => {
                            setCompareOpen(false);
                            openProductModal(item.id);
                          }}
                        />
                        <strong>{item.name}</strong>
                        <span className="muted">{item.brand}</span>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Price</td>
                  {items.map((item) => (
                    <td key={item.id}>
                      <strong>{formatPrice(item.price, currency)}</strong>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Rating</td>
                  {items.map((item) => (
                    <td key={item.id}>
                      <span className="rating-inline">
                        <Star size={13} fill="currentColor" /> {item.rating.toFixed(1)} (
                        {item.reviewCount})
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td>Availability</td>
                  {items.map((item) => (
                    <td key={item.id}>
                      {item.stock > 0 ? `${item.stock} in stock` : 'Out of Stock'}
                    </td>
                  ))}
                </tr>
                {allSpecKeys.map((key) => {
                  const vals = items.map((i) => i.specs[key] ?? '—');
                  const isDiff = new Set(vals).size > 1;
                  return (
                    <tr key={key} className={highlightDiff && isDiff ? 'diff-row' : ''}>
                      <td>{key}</td>
                      {vals.map((v, idx) => (
                        <td key={idx}>{v}</td>
                      ))}
                    </tr>
                  );
                })}
                <tr>
                  <td>Action</td>
                  {items.map((item) => (
                    <td key={item.id}>
                      <button
                        type="button"
                        className="btn-primary btn-xs"
                        onClick={() => addToCart(item.id)}
                      >
                        <ShoppingBag size={13} /> Add to Bag
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
