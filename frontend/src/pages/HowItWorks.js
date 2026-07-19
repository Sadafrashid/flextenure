import React from 'react';
import { Link } from 'react-router-dom';

export default function HowItWorks() {
  return (
    <>
      <section className="section" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(108,99,255,0.1) 0%, transparent 70%)', paddingBottom: '3rem', textAlign: 'center' }}>
        <div className="container">
          <div className="section-label">The Model Explained</div>
          <h1 className="section-title">How FlexTenure Works</h1>
          <p className="section-sub" style={{ margin: '0 auto 2rem' }}>
            No loan. No interest. No CIBIL impact. A two-pool structure that works for everyone.
          </p>
        </div>
      </section>

      {/* FOR MERCHANTS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-label">For Merchants</div>
          <h2 className="section-title">Double working capital. One transaction.</h2>
          <p className="section-sub">Here's exactly what happens when a customer buys from your store using FlexTenure.</p>

          <div className="flow-steps">
            <div className="flow-step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h3>Customer selects a product — say Rs.10,000</h3>
                <p>Their credit card is charged Rs.10,000 (Pool 1). This amount flows to you immediately as a security deposit. No approval. No CIBIL check. No waiting.</p>
                <span className="step-amount">+Rs.10,000 to you on Day 1</span>
              </div>
            </div>
            <div className="flow-step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h3>The next month — Pool 2 kicks in</h3>
                <p>A fresh Rs.10,000 is debited from the customer's card the day after their credit card bill is generated. This flows to you as additional working capital.</p>
                <span className="step-amount">+Rs.10,000 again = Rs.20,000 total</span>
              </div>
            </div>
            <div className="flow-step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h3>You hold Rs.20,000 for ~19 days each month</h3>
                <p>Each month, Pool 2 cycles. You hold the security deposit + fresh monthly debit for approximately 19 days. That's your working capital.</p>
                <span className="step-amount">Cost: Rs.200/month only</span>
              </div>
            </div>
            <div className="flow-step">
              <div className="step-num">4</div>
              <div className="step-content">
                <h3>Customer pays EMI — platform handles everything</h3>
                <p>The platform automatically handles billing, notifications, and reconciliation. You get a clean dashboard showing all transactions, working capital balance, and customer statuses.</p>
                <span className="step-amount">Zero collections work for you</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOR CUSTOMERS */}
      <section className="section">
        <div className="container">
          <div className="section-label">For Customers</div>
          <h2 className="section-title">Buy now. Pay at your own pace.</h2>
          <p className="section-sub">No loan is created. Nothing is reported to CIBIL. It's a security deposit + subscription — not credit.</p>

          <div className="flow-steps">
            <div className="flow-step">
              <div className="step-num">1</div>
              <div className="step-content">
                <h3>Pick any product at a FlexTenure merchant</h3>
                <p>Your credit card is charged the product price only. You get the product on Day 1. No approval. No CIBIL check. No new account.</p>
              </div>
            </div>
            <div className="flow-step">
              <div className="step-num">2</div>
              <div className="step-content">
                <h3>Automatic billing — with 3 days notice</h3>
                <p>The platform handles billing automatically each month using your existing card. You get a notification 3 days before any debit. No surprises. Full visibility in the app at all times.</p>
              </div>
            </div>
            <div className="flow-step">
              <div className="step-num">3</div>
              <div className="step-content">
                <h3>Pay what you can. No penalty if you skip.</h3>
                <p>Rs.5,000 one month. Rs.200 the next. Zero if it is a tight month. Zero interest charged. Zero penalty applied. Your balance reduces exactly by what you paid. Tenure extends, not penalises.</p>
                <span className="step-amount">🔒 No loan created. Nothing reported to CIBIL.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POOL EXPLAINER */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-label">The Two-Pool Structure</div>
          <h2 className="section-title">Pool 1 and Pool 2 — explained simply</h2>
          <div className="card-grid" style={{ marginTop: '2rem' }}>
            <div className="card" style={{ borderTop: '4px solid var(--accent)' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>🏊 Pool 1</div>
              <h3>Security Deposit</h3>
              <p style={{ margin: '0.75rem 0 1rem' }}>The product price charged on Day 1. Goes directly to the merchant as a security deposit. This is what gives merchants double working capital from day one.</p>
              <div style={{ background: 'rgba(108,99,255,0.07)', padding: '0.75rem', borderRadius: 10, fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600 }}>
                Example: Customer buys Rs.10,000 product → Rs.10,000 to merchant immediately
              </div>
            </div>
            <div className="card" style={{ borderTop: '4px solid var(--green)' }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>🏊 Pool 2</div>
              <h3>Monthly Working Capital</h3>
              <p style={{ margin: '0.75rem 0 1rem' }}>A fresh debit each month equal to the instalment amount. The day after the customer's credit card bill is generated — so it comes from available credit.</p>
              <div style={{ background: 'rgba(16,185,129,0.07)', padding: '0.75rem', borderRadius: 10, fontSize: '0.85rem', color: 'var(--green)', fontWeight: 600 }}>
                Example: Rs.10,000 / 12 months = Rs.833/month fresh working capital
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--accent)', padding: '4rem 5%', textAlign: 'center' }}>
        <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Ready to start your free pilot?</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem', fontSize: '1.05rem' }}>No complicated setup. No long bank approvals. 90 days free in one store.</p>
        <Link to="/#pilot" className="btn btn-xl" style={{ background: 'white', color: 'var(--accent)', fontWeight: 700 }}>Apply for Free Pilot →</Link>
      </section>
    </>
  );
}
