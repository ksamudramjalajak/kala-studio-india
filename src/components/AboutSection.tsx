import React from 'react';
import { ArrowUpRight, Compass, MapPin, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const ATELIER_HUBS = [
  {
    city: 'Bengaluru',
    craft: 'Acoustic Engineering & CNC Prototyping',
  },
  {
    city: 'Jaipur & Moradabad',
    craft: 'Sapphire Horology & Hand-Turned Solid Brass',
  },
  {
    city: 'Pune & Coorg',
    craft: 'Mechanical Keyboards & Precision Brew Hardware',
  },
];

export const AboutSection: React.FC = () => {
  const { setCategory } = useStore();

  return (
    <section className="about-section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-story">
            <span className="section-eyebrow">
              <Sparkles size={13} /> ABOUT KALA STUDIO
            </span>
            <h2 className="about-title">
              Where Indian Karigari Meets Contemporary Industrial Design.
            </h2>
            <p className="about-lead">
              Founded across Bengaluru, Jaipur, and Mumbai, <strong>Kala Studio (काला इंडिया)</strong>{' '}
              creates enduring everyday objects—from planar-hybrid studio headphones and CNC-milled
              mechanical keyboards to Moradabad brass task lamps and Chikmagalur pour-over kettles.
            </p>
            <p className="about-body">
              Every piece is engineered to thrive in Indian homes and climates: monsoon-sealed YKK
              AquaGuard® zippers, 230V surge-protected optics, Grade 5 titanium frames, and
              zero-plastic khadi & molded-pulp packaging shipped across 19,000+ PIN codes with
              instant UPI, RuPay, and Cash-on-Delivery support.
            </p>

            <div className="about-metrics">
              <div className="about-metric">
                <strong>19,000+</strong>
                <span>Indian PIN Codes Served</span>
              </div>
              <div className="about-metric">
                <strong>4 Cities</strong>
                <span>Design & Craft Workshops</span>
              </div>
              <div className="about-metric">
                <strong>Up to 5 Yrs</strong>
                <span>Pan-India Studio Care</span>
              </div>
            </div>

            <div className="about-cta-row">
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  setCategory('All');
                  document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span>Explore Full Collection</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>

          <div className="about-card-stack">
            <div className="about-image-frame">
              <img
                src="./images/hero-workspace.jpg"
                alt="Kala Studio Bengaluru workshop desk objects"
              />
              <div className="about-image-caption">
                <Compass size={15} />
                <span>Designed in India · Built for Daily Rituals</span>
              </div>
            </div>

            <div className="about-hubs-card">
              <h4>Our Indian Atelier Network</h4>
              <div className="about-hubs-list">
                {ATELIER_HUBS.map((hub) => (
                  <div key={hub.city} className="about-hub-item">
                    <MapPin size={15} />
                    <div>
                      <strong>{hub.city}</strong>
                      <span>{hub.craft}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
