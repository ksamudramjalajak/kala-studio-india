import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { HERO_SLIDES } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/currency';
import { Category } from '../types';

const QUICK_CATEGORIES: { label: Category; count: string }[] = [
  { label: 'Audio', count: '3 Objects' },
  { label: 'Workspace', count: '3 Objects' },
  { label: 'Watches', count: '1 Object' },
  { label: 'Travel & Apparel', count: '2 Objects' },
  { label: 'Home & Chai', count: '1 Object' },
  { label: 'Optics', count: '2 Objects' },
];

export const HeroSection: React.FC = () => {
  const { currency, openProductModal, setCategory } = useStore();
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(id);
  }, []);

  const slide = HERO_SLIDES[slideIdx];

  return (
    <section className="hero-section" id="top">
      <div className="container">
        <div className="hero-banner">
          <div className="hero-media">
            <img src={slide.image} alt={slide.title} className="hero-img" />
            <div className="hero-gradient" />
          </div>

          <div className="hero-content">
            <span className="hero-eyebrow">
              <Sparkles size={13} /> {slide.eyebrow}
            </span>
            <h1 className="hero-title">
              {slide.title.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i === 0 && <br />}
                </React.Fragment>
              ))}
            </h1>
            <p className="hero-subtitle">{slide.subtitle}</p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-primary btn-lg"
                onClick={() => openProductModal(slide.productId)}
              >
                <span>{slide.ctaText}</span>
                <ArrowRight size={17} />
              </button>
              <button
                type="button"
                className="btn-glass btn-lg"
                onClick={() => {
                  setCategory(slide.category);
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {slide.secondaryText}
              </button>
            </div>
          </div>

          <div
            className="hero-spotlight-card"
            onClick={() => openProductModal(slide.productId)}
          >
            <span className="spotlight-tag">{slide.badge}</span>
            <div className="spotlight-row">
              <div>
                <div className="spotlight-label">Starting at</div>
                <div className="spotlight-price">{formatPrice(slide.priceInr, currency)}</div>
              </div>
              <span className="spotlight-arrow">
                <ArrowRight size={16} />
              </span>
            </div>
          </div>

          <div className="hero-controls">
            <button
              type="button"
              className="hero-nav-btn"
              aria-label="Previous slide"
              onClick={() =>
                setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
              }
            >
              <ChevronLeft size={18} />
            </button>
            <div className="hero-dots">
              {HERO_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`hero-dot ${idx === slideIdx ? 'active' : ''}`}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setSlideIdx(idx)}
                />
              ))}
            </div>
            <button
              type="button"
              className="hero-nav-btn"
              aria-label="Next slide"
              onClick={() => setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="hero-bottom-bar">
          <div className="category-pills-row">
            {QUICK_CATEGORIES.map((c) => (
              <button
                key={c.label}
                type="button"
                className="category-pill-card"
                onClick={() => {
                  setCategory(c.label);
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="cat-pill-name">{c.label}</span>
                <span className="cat-pill-count">{c.count}</span>
              </button>
            ))}
          </div>

          <div className="trust-bar">
            <div className="trust-item">
              <Truck size={16} />
              <span>Free Pan-India Express Shipping ₹2,999+</span>
            </div>
            <div className="trust-item">
              <ShieldCheck size={16} />
              <span>UPI, RuPay & Cash on Delivery Ready</span>
            </div>
            <div className="trust-item">
              <RotateCcw size={16} />
              <span>30-Day Home Trial Across 19,000+ PIN Codes</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
