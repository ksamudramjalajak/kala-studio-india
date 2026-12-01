import React, { useState } from 'react';
import {
  Award,
  Check,
  LogOut,
  MapPin,
  Package,
  RefreshCw,
  User,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { OrderStatus } from '../types';
import { formatPrice } from '../utils/currency';

const STATUS_STEPS: OrderStatus[] = ['Placed', 'Packed', 'In Transit', 'Delivered'];

export const AccountModal: React.FC = () => {
  const {
    isAccountOpen,
    setAccountOpen,
    accountTab,
    setAccountTab,
    user,
    orders,
    currency,
    loginDemoUser,
    logoutUser,
    addSavedAddress,
    reorderItems,
  } = useStore();

  const [loginName, setLoginName] = useState('Aarav Sharma');
  const [loginEmail, setLoginEmail] = useState('aarav.sharma@kalastudio.in');

  const [newLabel, setNewLabel] = useState('Studio');
  const [newStreet, setNewStreet] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newZip, setNewZip] = useState('');

  if (!isAccountOpen) return null;

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet.trim() || !newCity.trim()) return;
    addSavedAddress({
      label: newLabel || 'Home',
      fullName: user?.name ?? 'Guest',
      email: user?.email ?? '',
      phone: '+91 98450 71234',
      street: newStreet.trim(),
      city: newCity.trim(),
      state: newState.trim() || 'Karnataka',
      postalCode: newZip.trim() || '560038',
      country: 'India',
    });
    setNewStreet('');
    setNewCity('');
    setNewState('');
    setNewZip('');
  };

  return (
    <div className="modal-backdrop" onClick={() => setAccountOpen(false)}>
      <div className="account-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top-bar">
          <div className="modal-title-group">
            <User size={19} />
            <h3>{user ? `Namaste, ${user.name}` : 'Kala Studio Member Portal'}</h3>
            {user && (
              <span className="tier-badge">
                <Award size={12} /> {user.tier}
              </span>
            )}
          </div>
          <button type="button" className="icon-btn" onClick={() => setAccountOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <div className="account-tabs">
          <button
            type="button"
            className={`pm-tab-btn ${accountTab === 'orders' ? 'active' : ''}`}
            onClick={() => setAccountTab('orders')}
          >
            <Package size={15} /> Orders & Tracking ({orders.length})
          </button>
          <button
            type="button"
            className={`pm-tab-btn ${accountTab === 'addresses' ? 'active' : ''}`}
            onClick={() => setAccountTab('addresses')}
          >
            <MapPin size={15} /> Saved Addresses
          </button>
          <button
            type="button"
            className={`pm-tab-btn ${accountTab === 'profile' ? 'active' : ''}`}
            onClick={() => setAccountTab('profile')}
          >
            <User size={15} /> Account
          </button>
        </div>

        <div className="account-body">
          {accountTab === 'orders' && (
            <div className="orders-list">
              {orders.length === 0 ? (
                <div className="empty-state-compact">
                  <p>No orders placed yet.</p>
                </div>
              ) : (
                orders.map((ord) => {
                  const activeIdx = STATUS_STEPS.indexOf(ord.status);
                  return (
                    <div key={ord.id} className="order-card">
                      <div className="order-card-head">
                        <div>
                          <span className="mono order-id">{ord.id}</span>
                          <span className="muted">
                            {' '}
                            · Placed {new Date(ord.createdAt).toLocaleDateString('en-IN')}
                          </span>
                        </div>
                        <div className="order-card-right">
                          <span className="status-pill">{ord.status}</span>
                          <strong>{formatPrice(ord.total, currency)}</strong>
                        </div>
                      </div>

                      <div className="tracker-steps">
                        {STATUS_STEPS.map((st, idx) => (
                          <div
                            key={st}
                            className={`tracker-step ${idx <= activeIdx ? 'done' : ''}`}
                          >
                            <div className="tracker-dot">
                              {idx <= activeIdx ? <Check size={11} /> : idx + 1}
                            </div>
                            <span>{st}</span>
                          </div>
                        ))}
                      </div>

                      <div className="order-meta-line">
                        <span>
                          AWB: <code>{ord.trackingNumber}</code>
                        </span>
                        <span>ETA: {ord.estimatedDelivery}</span>
                      </div>

                      <div className="order-items-strip">
                        {ord.items.map((item, i) => (
                          <div key={i} className="order-mini-item">
                            <img src={item.image} alt={item.name} />
                            <div>
                              <strong>{item.name}</strong>
                              <span>
                                ×{item.quantity} · {item.color}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="order-card-footer">
                        <span className="muted">
                          Deliver to: {ord.address.street}, {ord.address.city} ({ord.address.postalCode})
                        </span>
                        <button
                          type="button"
                          className="btn-secondary btn-xs"
                          onClick={() => reorderItems(ord)}
                        >
                          <RefreshCw size={13} /> Reorder Items
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          )}

          {accountTab === 'addresses' && (
            <div className="addresses-panel">
              <div className="saved-addresses-grid">
                {(user?.savedAddresses ?? []).map((addr) => (
                  <div key={addr.id} className="address-card">
                    <span className="address-tag">{addr.label}</span>
                    <strong>{addr.fullName}</strong>
                    <p>
                      {addr.street}
                      <br />
                      {addr.city}, {addr.state} - {addr.postalCode}
                      <br />
                      {addr.country}
                    </p>
                  </div>
                ))}
              </div>

              <form className="add-address-form" onSubmit={handleSaveAddress}>
                <h4>Add New Indian Address</h4>
                <div className="form-grid-2">
                  <input
                    placeholder="Label (e.g. Home, Office)"
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                  />
                  <input
                    required
                    placeholder="House / Street / Locality"
                    value={newStreet}
                    onChange={(e) => setNewStreet(e.target.value)}
                  />
                </div>
                <div className="form-grid-3">
                  <input
                    required
                    placeholder="City"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                  />
                  <input
                    placeholder="State"
                    value={newState}
                    onChange={(e) => setNewState(e.target.value)}
                  />
                  <input
                    placeholder="PIN Code"
                    maxLength={6}
                    value={newZip}
                    onChange={(e) => setNewZip(e.target.value)}
                  />
                </div>
                <button type="submit" className="btn-primary btn-sm">
                  Save Address
                </button>
              </form>
            </div>
          )}

          {accountTab === 'profile' && (
            <div className="profile-panel">
              {user ? (
                <div className="signed-in-card">
                  <div>
                    <h4>{user.name}</h4>
                    <p className="muted">{user.email}</p>
                    <p className="tier-desc">
                      Active Benefits: Complimentary Express Air Shipping on ₹2,999+, Priority
                      Festive Drops, 30-Day Home Trial.
                    </p>
                  </div>
                  <button type="button" className="btn-secondary" onClick={logoutUser}>
                    <LogOut size={15} /> Sign Out
                  </button>
                </div>
              ) : (
                <form
                  className="login-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    loginDemoUser(loginName, loginEmail);
                  }}
                >
                  <h4>Sign In / Create Kala Account</h4>
                  <label className="field">
                    <span>Full Name</span>
                    <input
                      required
                      value={loginName}
                      onChange={(e) => setLoginName(e.target.value)}
                    />
                  </label>
                  <label className="field">
                    <span>Email Address</span>
                    <input
                      type="email"
                      required
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                    />
                  </label>
                  <button type="submit" className="btn-primary">
                    Continue to Kala Account
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
