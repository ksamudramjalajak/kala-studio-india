import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Globe, Leaf, Shield, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const EditorialFooter: React.FC = () => {
  const { setCategory, setAccountOpen, setAccountTab, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Namaste! Code NAMASTE15 unlocked for 15% off.');
  };

  return (
    <>
      <section className="pillars-section">
        <div className="container pillars-grid">
          <div className="pillar-card">
            <Sparkles size={22} />
            <h3>Karigar Meets Precision</h3>
            <p>
              Combining Moradabad brass, Nilambur teak, and Pune CNC aluminum craft with timeless
              industrial ergonomics.
            </p>
          </div>
          <div className="pillar-card">
            <Leaf size={22} />
            <h3>100% Plastic-Free Parcels</h3>
            <p>
              Shipped across 19,000+ Indian PIN codes in zero-plastic molded pulp and reusable
              khadi dust sleeves.
            </p>
          </div>
          <div className="pillar-card">
            <Shield size={22} />
            <h3>Pan-India Studio Care</h3>
            <p>
              30-day home trial with free doorstep pickup returns and up to 5 years of authorised
              service coverage.
            </p>
          </div>
          <div className="pillar-card">
            <Globe size={22} />
            <h3>INR & Global Dispatch</h3>
            <p>
              Instant UPI, RuPay & COD inside India plus transparent USD, EUR, GBP, and AED
              checkout worldwide.
            </p>
          </div>
        </div>
      </section>

      <section className="newsletter-section">
        <div className="container newsletter-box">
          <div className="newsletter-copy">
            <span className="section-eyebrow">KALA PRIVATE DISPATCH</span>
            <h2>Receive 15% off your first studio object.</h2>
            <p>
              Early invites to Bengaluru & Mumbai pop-up listening rooms, festive archive drops,
              and artisan collaborations.
            </p>
          </div>

          {subscribed ? (
            <div className="subscribed-badge">
              <CheckCircle2 size={20} />
              <span>
                You're on the list! Use code <strong>NAMASTE15</strong> at checkout.
              </span>
            </div>
          ) : (
            <form className="newsletter-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn-primary">
                <span>Join Dispatch</span>
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="brand-logo">
              <span className="brand-mark">क</span>
              <span className="brand-wordmark">
                KALA<span className="brand-sub">INDIA</span>
              </span>
            </div>
            <p>
              Modern Indian acoustics, tactile workspace tools, and enduring everyday carry
              designed across Bengaluru, Jaipur & Mumbai.
            </p>
          </div>

          <div className="footer-col">
            <h4>Collections</h4>
            {(['Audio', 'Workspace', 'Watches', 'Travel & Apparel', 'Home & Chai', 'Optics'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setCategory(cat);
                    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {cat}
                </button>
              )
            )}
          </div>

          <div className="footer-col">
            <h4>Client Services</h4>
            <button
              type="button"
              onClick={() => {
                setAccountTab('orders');
                setAccountOpen(true);
              }}
            >
              Track Delhivery / BlueDart
            </button>
            <button
              type="button"
              onClick={() => {
                setAccountTab('addresses');
                setAccountOpen(true);
              }}
            >
              Saved Indian Addresses
            </button>
            <button
              type="button"
              onClick={() => {
                setAccountTab('profile');
                setAccountOpen(true);
              }}
            >
              Kala Member Portal
            </button>
            <button
              type="button"
              onClick={() => showToast('30-Day Home Trial & GST Invoice apply to all orders.', 'info')}
            >
              GST Billing & Warranty
            </button>
          </div>

          <div className="footer-col">
            <h4>Active India Promo Codes</h4>
            <div className="footer-promo-list">
              <code>NAMASTE15</code> — 15% Off Storewide
              <br />
              <code>FESTIVE500</code> — ₹500 Off ₹2,500+
              <br />
              <code>FREESHIP</code> — Free Express Air
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 Kala Studio India Pvt. Ltd. · Bengaluru · Jaipur · Mumbai</span>
          <div className="payment-badges">
            <span>UPI</span>
            <span>RUPAY</span>
            <span>VISA</span>
            <span>MASTERCARD</span>
            <span>COD</span>
          </div>
        </div>
      </footer>
    </>
  );
};
