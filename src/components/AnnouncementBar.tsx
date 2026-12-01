import React, { useEffect, useState } from 'react';
import { Copy, Sparkles, Timer } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { showToast, setFilters } = useStore();
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 19);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 6 * 3600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const copyCode = (code: string) => {
    navigator.clipboard?.writeText(code).catch(() => {});
    showToast(`Copied promo code ${code} to clipboard`);
  };

  return (
    <div className="announcement-bar">
      <div className="container announcement-inner">
        <div className="announcement-left">
          <Sparkles size={14} />
          <span>
            Complimentary Pan-India Express Shipping on orders over <strong>₹2,999</strong>
          </span>
        </div>

        <button
          type="button"
          className="announcement-pill"
          onClick={() => copyCode('NAMASTE15')}
          title="Click to copy promo code"
        >
          <span>
            Use code <strong>NAMASTE15</strong> for 15% off
          </span>
          <Copy size={12} />
        </button>

        <button
          type="button"
          className="announcement-timer"
          onClick={() => {
            setFilters((prev) => ({ ...prev, onSaleOnly: true }));
            document.getElementById('flash-deals')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <Timer size={14} />
          <span>Festive Drop ends in</span>
          <code>
            {hrs}:{mins}:{secs}
          </code>
        </button>
      </div>
    </div>
  );
};
