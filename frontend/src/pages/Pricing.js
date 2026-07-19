import React from 'react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  return (
    <>
      <section className="section" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(108,99,255,0.1) 0%, transparent 70%)', textAlign: 'center', paddingBottom: '3rem' }}>
        <div className="container">
          <div className="section-label">Simple, Transparent</div>
          <h1 className="section-title">Rs.200/month.<br />That's it.</h1>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            No per-transaction fees. No percentage cuts. No setup cost. No hidden charges — for you or your customer.
          </p>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="pricing-grid" style={{ maxWidth: 900, margin: '0 auto' }}>
            {/* Pilot */}
            <div className="pricing-card">
              <div className="section-label" style={{ marginBottom: '0.5rem' }}>Pilot</div>
              <div className="price-amount">Free <span>/ 90 days</span></div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '1rem 0' }}>
                Start in one store. No commitment. No credit card.
              </p>
              <ul className="price-features">
                <li>1 store location</li>
                <li>Unlimited transactions</li>
                <li>Any credit card accepted</li>
                <li>Customer app access</li>
                <li>Basic merchant dashboard</li>
                <li>Email support</li>
              </ul>
              <a href="/#pilot" className="btn btn-outline btn-lg" style={{ width: '100%', justifyContent: 'center' }}>Apply for Pilot</a>
            </div>

            {/* Pro */}
            <div className="pricing-card featured">
              <div className="section-label" style={{ marginBottom: '0.5rem' }}>Pro</div>
              <div className="price-amount">Rs.200 <span>/ month per store</span></div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '1rem 0' }}>
                After your pilot. Per store, per month. Scale as you grow.
              </p>
              <ul className="price-features">
                <li>1 store location</li>
                <li>Unlimited transactions</li>
                <li>Any credit card accepted</li>
                <li>Customer app access</li>
                <li>Full merchant dashboard</li>
                <li>Working capital analytics</li>
                <li>Priority support</li>
                <li>Add stores at Rs.200/month each</li>
              </ul>
              <Link to="/register" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }}>Get Started</Link>
            </div>

            {/* Enterprise */}
            <div className="pricing-card">
              <div className="section-label" style={{ marginBottom: '0.5rem' }}>Enterprise</div>
              <div className="price-amount" style={{ fontSize: '2rem' }}>Custom</div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: '1rem 0' }}>
                For chains and large retailers with 10+ locations.
              </p>
              <ul className="price-features">
                <li>Multiple locations</li>
                <li>Unlimited transactions</li>
                <li>Dedicated account manager</li>
                <li>Custom integration</li>
                <li>Advanced analytics & reporting</li>
                <li>API access</li>
                <li>SLA-backed support</li>
              </ul>
              <a href="mailto:enterprise@flextenure.com" className="btn btn-outline btn-lg" style={{ width: '100%', justifyContent: 'center' }}>Contact Us</a>
            </div>
          </div>
        </div>
      </section>

      {/* What it costs the customer */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div className="section-label">For Customers</div>
            <h2 className="section-title">What does the customer pay?</h2>
            <p className="section-sub" style={{ margin: '0 auto' }}>Exactly the product price. Nothing more. Zero interest. Ever.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem', maxWidth: 860, margin: '0 auto' }}>
            {[
              { label: 'Product Price', value: 'Rs.10,000', desc: 'Charged on Day 1 — all of it goes to the merchant as security.', color: 'var(--accent)' },
              { label: 'Interest Charged', value: 'Rs.0', desc: 'Zero interest. Not hidden in MRP. Not added to EMI. Genuinely zero.', color: 'var(--green)' },
              { label: 'Penalty for Skipping', value: 'Rs.0', desc: 'Skip a month? Tenure extends by one month. That\'s all. No fee, no call.', color: 'var(--green)' },
              { label: 'CIBIL Impact', value: 'None', desc: 'No loan is created. Nothing is reported to any credit bureau. Ever.', color: 'var(--green)' },
            ].map((item, i) => (
              <div key={i} className="card" style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2.25rem', fontFamily: 'Sora, sans-serif', fontWeight: 800, color: item.color, marginBottom: '0.5rem' }}>{item.value}</div>
                <div style={{ fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.9rem' }}>{item.label}</div>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--primary)', padding: '4rem 5%', textAlign: 'center' }}>
        <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Rs.200/month vs Rs.4,000 per sale.</h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', fontSize: '1.05rem' }}>Switch once. Save every sale. Start your 90-day pilot free.</p>
        <a href="/#pilot" className="btn btn-primary btn-xl">Start Free Pilot →</a>
      </section>
    </>
  );
}
