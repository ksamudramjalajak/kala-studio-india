import React, { useState } from 'react';
import {
  CheckCircle2,
  CreditCard,
  Lock,
  MapPin,
  Printer,
  Smartphone,
  Truck,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { Address, Order, ShippingMethod } from '../types';
import { formatPrice } from '../utils/currency';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    setCheckoutOpen,
    cart,
    products,
    currency,
    cartSubtotal,
    discountAmount,
    appliedCoupon,
    giftWrap,
    user,
    placeOrder,
    setAccountOpen,
    setAccountTab,
  } = useStore();

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const defaultAddr = user?.savedAddresses[0];
  const [address, setAddress] = useState<Address>({
    id: 'checkout-addr',
    label: 'Primary',
    fullName: defaultAddr?.fullName ?? 'Aarav Sharma',
    email: defaultAddr?.email ?? 'aarav.sharma@kalastudio.in',
    phone: defaultAddr?.phone ?? '+91 98450 71234',
    street: defaultAddr?.street ?? '42, 100 Feet Road, HAL 2nd Stage, Indiranagar',
    city: defaultAddr?.city ?? 'Bengaluru',
    state: defaultAddr?.state ?? 'Karnataka',
    postalCode: defaultAddr?.postalCode ?? '560038',
    country: defaultAddr?.country ?? 'India',
  });

  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('express');
  const [payType, setPayType] = useState<'upi' | 'card' | 'cod'>('upi');
  const [upiId, setUpiId] = useState('aarav@okhdfcbank');
  const [cardNumber, setCardNumber] = useState('6521 8819 2044 4242');
  const [cardName, setCardName] = useState(address.fullName);
  const [cardExpiry, setCardExpiry] = useState('09/29');
  const [cardCvc, setCardCvc] = useState('842');

  if (!isCheckoutOpen) return null;

  const freeShipEligible =
    cartSubtotal >= 2999 || appliedCoupon?.type === 'freeship';
  const shippingCost =
    shippingMethod === 'same-day'
      ? 499
      : shippingMethod === 'express'
      ? freeShipEligible
        ? 0
        : 299
      : freeShipEligible
      ? 0
      : 149;
  const giftCost = giftWrap ? 199 : 0;
  const taxable = Math.max(0, cartSubtotal - discountAmount + giftCost);
  const tax = Math.round(taxable * 0.12);
  const grandTotal = Math.round(taxable + shippingCost + tax);

  const handleClose = () => {
    setCheckoutOpen(false);
    setStep(1);
    setConfirmedOrder(null);
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cardNumber.replace(/\D/g, '');
    const last4 =
      payType === 'card'
        ? digits.slice(-4) || '4242'
        : payType === 'upi'
        ? 'UPI'
        : 'COD';
    const methodLabel =
      payType === 'upi'
        ? `UPI (${upiId || 'GPay / PhonePe'})`
        : payType === 'card'
        ? 'RuPay / Visa Card'
        : 'Cash on Delivery (COD)';

    const created = placeOrder({
      address,
      shippingMethod,
      paymentMethod: methodLabel,
      paymentLast4: last4,
    });
    setConfirmedOrder(created);
    setStep(4);
  };

  return (
    <div className="modal-backdrop" onClick={handleClose}>
      <div className="checkout-modal" onClick={(e) => e.stopPropagation()}>
        <div className="checkout-header">
          <div className="checkout-brand">
            <Lock size={16} />
            <span>KALA STUDIO SECURE INDIA CHECKOUT</span>
          </div>
          <button type="button" className="icon-btn" onClick={handleClose}>
            <X size={20} />
          </button>
        </div>

        {step < 4 && (
          <div className="checkout-stepper">
            {[
              { num: 1, label: 'Address' },
              { num: 2, label: 'Delivery' },
              { num: 3, label: 'Payment (UPI / Card)' },
            ].map((s) => (
              <div
                key={s.num}
                className={`step-pill ${step === s.num ? 'active' : step > s.num ? 'done' : ''}`}
              >
                <span className="step-num">{s.num}</span>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        )}

        <div className={`checkout-body ${step === 4 ? 'single-col' : ''}`}>
          <div className="checkout-main">
            {step === 1 && (
              <form
                className="checkout-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  setStep(2);
                }}
              >
                <h3>
                  <MapPin size={17} /> Contact & Delivery Address
                </h3>
                <div className="form-grid-2">
                  <label className="field">
                    <span>Full Name</span>
                    <input
                      required
                      value={address.fullName}
                      onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>Email for GST Invoice</span>
                    <input
                      type="email"
                      required
                      value={address.email}
                      onChange={(e) => setAddress({ ...address, email: e.target.value })}
                    />
                  </label>
                </div>

                <div className="form-grid-2">
                  <label className="field">
                    <span>Mobile Number (+91)</span>
                    <input
                      required
                      value={address.phone}
                      onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>Country</span>
                    <input
                      required
                      value={address.country}
                      onChange={(e) => setAddress({ ...address, country: e.target.value })}
                    />
                  </label>
                </div>

                <label className="field">
                  <span>House / Flat No., Building & Locality</span>
                  <input
                    required
                    value={address.street}
                    onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  />
                </label>

                <div className="form-grid-3">
                  <label className="field">
                    <span>City</span>
                    <input
                      required
                      value={address.city}
                      onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>State</span>
                    <input
                      required
                      value={address.state}
                      onChange={(e) => setAddress({ ...address, state: e.target.value })}
                    />
                  </label>
                  <label className="field">
                    <span>PIN Code (6 Digits)</span>
                    <input
                      required
                      maxLength={6}
                      value={address.postalCode}
                      onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                    />
                  </label>
                </div>

                <div className="checkout-actions">
                  <button type="submit" className="btn-primary">
                    Continue to Delivery
                  </button>
                </div>
              </form>
            )}

            {step === 2 && (
              <div className="checkout-form">
                <h3>
                  <Truck size={17} /> Select Pan-India Delivery Speed
                </h3>

                <div className="shipping-options">
                  <label
                    className={`shipping-option-card ${
                      shippingMethod === 'standard' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="ship"
                      checked={shippingMethod === 'standard'}
                      onChange={() => setShippingMethod('standard')}
                    />
                    <div className="ship-info">
                      <strong>Delhivery Surface Standard</strong>
                      <span>Arrives in 4–5 business days · 19,000+ PIN codes</span>
                    </div>
                    <strong>
                      {freeShipEligible ? 'FREE' : formatPrice(149, currency)}
                    </strong>
                  </label>

                  <label
                    className={`shipping-option-card ${
                      shippingMethod === 'express' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="ship"
                      checked={shippingMethod === 'express'}
                      onChange={() => setShippingMethod('express')}
                    />
                    <div className="ship-info">
                      <strong>BlueDart Priority Air Express</strong>
                      <span>Arrives in 2 business days · Insured OTP delivery</span>
                    </div>
                    <strong>
                      {freeShipEligible ? 'FREE' : formatPrice(299, currency)}
                    </strong>
                  </label>

                  <label
                    className={`shipping-option-card ${
                      shippingMethod === 'same-day' ? 'selected' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="ship"
                      checked={shippingMethod === 'same-day'}
                      onChange={() => setShippingMethod('same-day')}
                    />
                    <div className="ship-info">
                      <strong>Metro Same-Day Hand Courier</strong>
                      <span>Bengaluru, Mumbai, Delhi NCR & Hyderabad by 9 PM</span>
                    </div>
                    <strong>{formatPrice(499, currency)}</strong>
                  </label>
                </div>

                <div className="checkout-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setStep(1)}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setStep(3)}
                  >
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <form className="checkout-form" onSubmit={handleCompleteOrder}>
                <h3>
                  <CreditCard size={17} /> Payment Details
                </h3>

                <div className="pay-method-tabs">
                  <button
                    type="button"
                    className={`pay-tab ${payType === 'upi' ? 'active' : ''}`}
                    onClick={() => setPayType('upi')}
                  >
                    UPI (GPay / PhonePe)
                  </button>
                  <button
                    type="button"
                    className={`pay-tab ${payType === 'card' ? 'active' : ''}`}
                    onClick={() => setPayType('card')}
                  >
                    RuPay / Visa Card
                  </button>
                  <button
                    type="button"
                    className={`pay-tab ${payType === 'cod' ? 'active' : ''}`}
                    onClick={() => setPayType('cod')}
                  >
                    Cash on Delivery
                  </button>
                </div>

                {payType === 'upi' && (
                  <div className="upi-panel">
                    <div className="pay-alt-box">
                      <Smartphone size={22} />
                      <div>
                        <strong>Instant BHIM UPI Zero-Fee Payment</strong>
                        <p>Works with Google Pay, PhonePe, Paytm, CRED & BHIM.</p>
                      </div>
                    </div>
                    <label className="field">
                      <span>Enter UPI ID / VPA</span>
                      <input
                        required
                        placeholder="yourname@okhdfcbank"
                        value={upiId}
                        onChange={(e) => setUpiId(e.target.value)}
                      />
                    </label>
                  </div>
                )}

                {payType === 'card' && (
                  <>
                    <div className="virtual-card-preview">
                      <div className="vc-top">
                        <span>KALA PAY · INDIA</span>
                        <span>RUPAY SELECT</span>
                      </div>
                      <div className="vc-number">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </div>
                      <div className="vc-bottom">
                        <div>
                          <small>CARDHOLDER</small>
                          <div>{cardName.toUpperCase() || 'YOUR NAME'}</div>
                        </div>
                        <div>
                          <small>EXPIRES</small>
                          <div>{cardExpiry || 'MM/YY'}</div>
                        </div>
                      </div>
                    </div>

                    <label className="field">
                      <span>Card Number</span>
                      <input
                        required
                        maxLength={19}
                        value={cardNumber}
                        onChange={(e) => {
                          const raw = e.target.value.replace(/\D/g, '').slice(0, 16);
                          const formatted = raw.replace(/(.{4})/g, '$1 ').trim();
                          setCardNumber(formatted);
                        }}
                      />
                    </label>

                    <div className="form-grid-3">
                      <label className="field">
                        <span>Name on Card</span>
                        <input
                          required
                          value={cardName}
                          onChange={(e) => setCardName(e.target.value)}
                        />
                      </label>
                      <label className="field">
                        <span>Expiry (MM/YY)</span>
                        <input
                          required
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                        />
                      </label>
                      <label className="field">
                        <span>CVV</span>
                        <input
                          required
                          maxLength={4}
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                        />
                      </label>
                    </div>
                  </>
                )}

                {payType === 'cod' && (
                  <div className="pay-alt-box">
                    <Truck size={22} />
                    <div>
                      <strong>Cash or UPI QR at Your Doorstep</strong>
                      <p>Inspect the tamper-proof parcel seal before paying our courier.</p>
                    </div>
                  </div>
                )}

                <div className="checkout-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setStep(2)}
                  >
                    Back
                  </button>
                  <button type="submit" className="btn-primary">
                    Place Order · {formatPrice(grandTotal, currency)}
                  </button>
                </div>
              </form>
            )}

            {step === 4 && confirmedOrder && (
              <div className="order-confirmation">
                <div className="confirm-hero">
                  <CheckCircle2 size={46} className="confirm-icon" />
                  <h2>Namaste! Order Confirmed</h2>
                  <p>
                    Dhanyavaad, <strong>{confirmedOrder.address.fullName}</strong>. Your studio
                    order <code>{confirmedOrder.id}</code> is queued for dispatch.
                  </p>
                </div>

                <div className="receipt-card">
                  <div className="receipt-head">
                    <div>
                      <small>AWB TRACKING NUMBER</small>
                      <div className="mono">{confirmedOrder.trackingNumber}</div>
                    </div>
                    <div>
                      <small>ESTIMATED ARRIVAL</small>
                      <div>
                        <strong>{confirmedOrder.estimatedDelivery}</strong>
                      </div>
                    </div>
                  </div>

                  <div className="receipt-items">
                    {confirmedOrder.items.map((item, idx) => (
                      <div key={idx} className="receipt-row">
                        <span>
                          {item.quantity}× {item.name} ({item.color}, {item.size})
                        </span>
                        <strong>{formatPrice(item.unitPrice * item.quantity, currency)}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="receipt-totals">
                    <div className="receipt-row">
                      <span>Subtotal</span>
                      <span>{formatPrice(confirmedOrder.subtotal, currency)}</span>
                    </div>
                    {confirmedOrder.discount > 0 && (
                      <div className="receipt-row discount">
                        <span>Promo ({confirmedOrder.couponCode})</span>
                        <span>-{formatPrice(confirmedOrder.discount, currency)}</span>
                      </div>
                    )}
                    <div className="receipt-row">
                      <span>Shipping</span>
                      <span>
                        {confirmedOrder.shippingCost === 0
                          ? 'FREE'
                          : formatPrice(confirmedOrder.shippingCost, currency)}
                      </span>
                    </div>
                    <div className="receipt-row">
                      <span>GST (12%)</span>
                      <span>{formatPrice(confirmedOrder.tax, currency)}</span>
                    </div>
                    <div className="receipt-row grand">
                      <strong>Total ({confirmedOrder.paymentMethod})</strong>
                      <strong>{formatPrice(confirmedOrder.total, currency)}</strong>
                    </div>
                  </div>
                </div>

                <div className="confirm-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => window.print()}
                  >
                    <Printer size={16} /> Print GST Receipt
                  </button>
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      handleClose();
                      setAccountTab('orders');
                      setAccountOpen(true);
                    }}
                  >
                    Track My Order
                  </button>
                </div>
              </div>
            )}
          </div>

          {step < 4 && (
            <aside className="checkout-summary">
              <h4>Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)})</h4>
              <div className="cs-items">
                {cart.map((c) => {
                  const p = products.find((pr) => pr.id === c.productId);
                  if (!p) return null;
                  return (
                    <div key={c.key} className="cs-item">
                      <img src={p.image} alt={p.name} />
                      <div className="cs-item-meta">
                        <strong>{p.name}</strong>
                        <span>
                          {c.color} · ×{c.quantity}
                        </span>
                      </div>
                      <span>{formatPrice(p.price * c.quantity, currency)}</span>
                    </div>
                  );
                })}
              </div>

              <div className="cs-totals">
                <div className="summary-line">
                  <span>Subtotal</span>
                  <span>{formatPrice(cartSubtotal, currency)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="summary-line discount">
                    <span>Discount</span>
                    <span>-{formatPrice(discountAmount, currency)}</span>
                  </div>
                )}
                {giftWrap && (
                  <div className="summary-line">
                    <span>Silk Potli Gift Box</span>
                    <span>{formatPrice(199, currency)}</span>
                  </div>
                )}
                <div className="summary-line">
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'FREE' : formatPrice(shippingCost, currency)}</span>
                </div>
                <div className="summary-line">
                  <span>GST (12%)</span>
                  <span>{formatPrice(tax, currency)}</span>
                </div>
                <div className="summary-line total">
                  <span>Total</span>
                  <span>{formatPrice(grandTotal, currency)}</span>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};
