import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const faqs = [
  {
    q: 'Is FlexTenure a loan product?',
    a: 'No. FlexTenure does not create a loan. It uses a security deposit and a monthly subscription structure. Nobody pays interest because no interest is charged anywhere in the model. The product price you pay on Day 1 is the only amount you ever pay for the product.',
  },
  {
    q: 'What happens if I miss a payment?',
    a: 'Nothing bad. Your balance stays the same. Your tenure extends by one month. No penalty is charged. No fee is added. No call is made. The cycle simply continues from the next month.',
  },
  {
    q: 'Does FlexTenure affect my CIBIL score?',
    a: 'No. FlexTenure does not create a loan. Nothing is reported to any credit bureau. Your CIBIL score is completely unaffected by using FlexTenure, whether you pay every month or not.',
  },
  {
    q: 'Which credit cards are accepted?',
    a: 'HDFC, ICICI, Axis, SBI, Kotak, Yes Bank — any credit card you already carry. No new card application. No waiting for approval. Start today.',
  },
  {
    q: 'Can I pay more than the minimum EMI amount?',
    a: 'Yes. You choose. Pay Rs.200 one month, Rs.5,000 the next. Zero interest charged. Zero penalty applied. Your balance reduces exactly by what you paid. Tenure extends, not penalises.',
  },
  {
    q: 'What is the FlexTenure billing cycle?',
    a: 'The platform debits an amount the day after your credit card bill is generated. This is used as merchant working capital and flows back through the payment system when you pay your EMI.',
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="faq-item">
      <div className={`faq-q ${open ? 'open' : ''}`} onClick={() => setOpen(!open)}>
        {q}
        <span className="icon">+</span>
      </div>
      {open && <div className="faq-a">{a}</div>}
    </div>
  );
}

export default function Home() {
  const [form, setForm] = useState({ businessName: '', ownerName: '', email: '', phone: '', businessType: '', city: '', monthlyRevenue: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('/api/pilot', form);
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-badge">90-Day Free Pilot — No Setup Fee</div>
        <h1>
          Every no-cost EMI<br />
          <span className="accent">costs you thousands.</span><br />
          FlexTenure doesn't.
        </h1>
        <p className="hero-sub">
          Give your customers flexible EMI on any credit card — without losing working capital to hidden bank charges. Rs.200/month. Any card. Any customer.
        </p>
        <div className="hero-cta">
          <a href="#pilot" className="btn btn-primary btn-xl">Start Free 90-Day Pilot</a>
          <Link to="/how-it-works" className="btn btn-outline btn-xl">See How It Works</Link>
        </div>
        <div className="hero-stats">
          <div className="stat-item">
            <div className="stat-value">Rs.200</div>
            <div className="stat-label">per month vs Rs.4,000 per sale</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">2×</div>
            <div className="stat-label">working capital from Day 1</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">0%</div>
            <div className="stat-label">interest charged. Ever.</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">Any</div>
            <div className="stat-label">credit card accepted</div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS — QUICK */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-label">The Model</div>
          <h2 className="section-title">Customer buys. You get paid double.</h2>
          <p className="section-sub">A two-pool structure that gives merchants working capital instead of taking it.</p>
          <div className="card-grid">
            <div className="card">
              <div className="card-icon">🛍️</div>
              <h3>Customer selects a product</h3>
              <p>Their card is charged the product price (Pool 1). That amount flows to you immediately as a security deposit.</p>
              <div style={{ marginTop: '0.75rem', background: 'rgba(108,99,255,0.07)', borderRadius: 10, padding: '0.75rem', fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 600 }}>
                You receive double the product value from Day 1
              </div>
            </div>
            <div className="card">
              <div className="card-icon">📅</div>
              <h3>Monthly working capital cycle</h3>
              <p>Each month, a fresh Rs.10,000 (Pool 2) is debited to the customer's card and flows to you as working capital.</p>
              <div style={{ marginTop: '0.75rem', background: 'rgba(16,185,129,0.07)', borderRadius: 10, padding: '0.75rem', fontSize: '0.85rem', color: 'var(--green)', fontWeight: 600 }}>
                Cost: Rs.200 per month only
              </div>
            </div>
            <div className="card">
              <div className="card-icon">⚙️</div>
              <h3>Platform handles everything</h3>
              <p>Customer pays EMI at their own pace. No collections calls. No penalties. No CIBIL impact. Full transparency via the app.</p>
              <div style={{ marginTop: '0.75rem', background: 'rgba(245,158,11,0.07)', borderRadius: 10, padding: '0.75rem', fontSize: '0.85rem', color: 'var(--yellow)', fontWeight: 600 }}>
                Zero hidden charges for you or your customer
              </div>
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/how-it-works" className="btn btn-outline btn-lg">Full Explanation →</Link>
          </div>
        </div>
      </section>

      {/* COMPARISON */}
      <section className="section">
        <div className="container">
          <div className="section-label">Why FlexTenure</div>
          <h2 className="section-title">Every EMI product in India has a hidden cost.<br />FlexTenure is the only one that doesn't.</h2>
          <p className="section-sub">See exactly how FlexTenure compares to traditional bank EMI and BNPL products.</p>
          <div style={{ overflowX: 'auto' }}>
            <table className="compare-table">
              <thead>
                <tr>
                  <th>Feature</th>
                  <th className="highlight">FlexTenure</th>
                  <th>Bank No-Cost EMI</th>
                  <th>BNPL</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Merchant cost per sale', 'Rs.200/month', 'Rs.2,500–4,000', 'Rs.1,500–3,000'],
                  ['Working capital impact', '2× on Day 1', 'Delayed settlement', 'Delayed settlement'],
                  ['Any credit card', '✅', '❌ Selected cards only', '❌ New account needed'],
                  ['CIBIL score impact', '✅ None', '❌ Loan on record', '❌ Loan on record'],
                  ['Skip month penalty', '✅ Zero', '❌ Late fee applied', '❌ Penalty + call'],
                  ['Interest paid by customer', '✅ Zero', '❌ Hidden in MRP', '❌ Interest charged'],
                  ['Setup time', '90-day pilot', '3–6 months approval', '2–4 weeks'],
                ].map(([feature, ft, bank, bnpl], i) => (
                  <tr key={i}>
                    <td>{feature}</td>
                    <td style={{ color: ft.startsWith('✅') ? 'var(--green)' : 'var(--accent)', fontWeight: 600 }}>
                      {ft.replace('✅ ', '')}
                    </td>
                    <td style={{ color: bank.startsWith('❌') ? 'var(--red)' : 'inherit' }}>
                      {bank.replace('❌ ', '')}
                    </td>
                    <td style={{ color: bnpl.startsWith('❌') ? 'var(--red)' : 'inherit' }}>
                      {bnpl.replace('❌ ', '')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* CUSTOMER BENEFITS */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-label">For Customers</div>
          <h2 className="section-title">Every item on this list is something no bank EMI or BNPL product gives you.</h2>
          <div className="card-grid" style={{ marginTop: '2rem' }}>
            {[
              { icon: '💳', title: 'Any card you already carry', desc: 'No new account. No CIBIL check. No waiting. If you have a credit card, it works — HDFC, ICICI, Axis, SBI, Kotak, Yes Bank.' },
              { icon: '🔄', title: 'Pay what you can, when you can', desc: 'Rs.5,000 one month. Rs.200 the next. Zero if it is a tight month. Zero interest charged. Your balance reduces exactly by what you paid.' },
              { icon: '🛡️', title: 'Your CIBIL is completely safe', desc: 'No loan is created. Nothing is reported to any credit bureau. Your credit score is unaffected whether you pay every month or skip one.' },
              { icon: '🔔', title: 'No surprises. Ever.', desc: 'You get a notification 3 days before any debit. One clean dashboard. Know exactly where you stand, every single day.' },
              { icon: '⏱️', title: 'Tenure extends, never penalises', desc: 'Tight month and paid nothing? Tenure extends by one month. No late fee. No penalty charge. No collections call.' },
              { icon: '📱', title: 'Full visibility in the app', desc: 'Outstanding balance, payment history, upcoming debit dates — one clean dashboard at all times.' },
            ].map((c, i) => (
              <div className="card" key={i}>
                <div className="card-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="section" style={{ background: 'linear-gradient(135deg, rgba(108,99,255,0.05) 0%, rgba(108,99,255,0.02) 100%)' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.3 }}>"</div>
            <p style={{ fontSize: '1.3rem', fontStyle: 'italic', color: 'var(--primary)', fontWeight: 500, lineHeight: 1.7, marginBottom: '1.5rem' }}>
              I needed a slow month. Paid Rs.200. No call. No fee. Balance went down exactly Rs.200. That's it. That's the product.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
              <div style={{ width: 42, height: 42, borderRadius: '50%', background: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700 }}>P</div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>Priya S.</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Freelance Designer, Pune</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-label">Questions</div>
          <h2 className="section-title">No catch. No fine print.</h2>
          <p className="section-sub">Everything you need to know before you start.</p>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            {faqs.map((f, i) => <FAQItem key={i} {...f} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <Link to="/faq" className="btn btn-outline btn-lg">View All FAQs →</Link>
          </div>
        </div>
      </section>

      {/* PILOT FORM */}
      <section className="pilot-section" id="pilot">
        <div className="section-label" style={{ color: 'rgba(255,255,255,0.5)' }}>90-Day Free Pilot</div>
        <h2 className="section-title" style={{ color: 'white', marginBottom: '0.75rem' }}>No complicated setup.<br />No long bank approvals.</h2>
        <p className="section-sub">Start with a 90-day free pilot in one store. No complicated approval process. No hidden steps. No surprises after you sign up.</p>

        {submitted ? (
          <div style={{ background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 16, padding: '2.5rem', maxWidth: 500, margin: '0 auto', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🎉</div>
            <h3 style={{ color: 'white', fontSize: '1.3rem', marginBottom: '0.5rem' }}>Application received!</h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>We'll contact you within 24 hours to set up your free pilot. No complicated approval process. No hidden steps.</p>
          </div>
        ) : (
          <form className="pilot-form" onSubmit={handleSubmit}>
            {error && <div className="alert alert-error" style={{ background: 'rgba(239,68,68,0.15)', color: '#fca5a5', borderColor: 'rgba(239,68,68,0.3)' }}>{error}</div>}
            <div className="form-grid">
              <div className="form-group">
                <label>Business Name *</label>
                <input name="businessName" required value={form.businessName} onChange={handleChange} placeholder="Your store name" />
              </div>
              <div className="form-group">
                <label>Owner Name *</label>
                <input name="ownerName" required value={form.ownerName} onChange={handleChange} placeholder="Your full name" />
              </div>
              <div className="form-group">
                <label>Email *</label>
                <input name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@business.com" />
              </div>
              <div className="form-group">
                <label>Phone *</label>
                <input name="phone" required value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
              </div>
              <div className="form-group">
                <label>Business Type</label>
                <select name="businessType" value={form.businessType} onChange={handleChange}>
                  <option value="">Select type</option>
                  <option>Electronics</option>
                  <option>Furniture</option>
                  <option>Jewellery</option>
                  <option>Clothing & Fashion</option>
                  <option>Home Appliances</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label>City</label>
                <input name="city" value={form.city} onChange={handleChange} placeholder="Mumbai, Delhi..." />
              </div>
            </div>
            <div className="form-group">
              <label>Monthly Revenue (approx)</label>
              <select name="monthlyRevenue" value={form.monthlyRevenue} onChange={handleChange}>
                <option value="">Select range</option>
                <option>Under Rs.1 Lakh</option>
                <option>Rs.1–5 Lakh</option>
                <option>Rs.5–20 Lakh</option>
                <option>Above Rs.20 Lakh</option>
              </select>
            </div>
            <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem' }} disabled={loading}>
              {loading ? 'Submitting...' : 'Start My Free 90-Day Pilot →'}
            </button>
            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)' }}>
              No credit card required. No setup fee. No commitment.
            </p>
          </form>
        )}
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <span className="nav-logo">Flex<span style={{ color: 'rgba(255,255,255,0.8)' }}>Tenure</span></span>
            <p>Flexible EMI on any credit card. Working capital for merchants. Zero interest. Zero CIBIL impact. For everyone.</p>
          </div>
          <div className="footer-col">
            <h4>Product</h4>
            <ul>
              <li><a href="/how-it-works">How It Works</a></li>
              <li><a href="/pricing">Pricing</a></li>
              <li><a href="#pilot">90-Day Pilot</a></li>
              <li><a href="/faq">FAQ</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>For Merchants</h4>
            <ul>
              <li><a href="/register">Get Started</a></li>
              <li><a href="/merchant/dashboard">Dashboard</a></li>
              <li><a href="#pilot">Apply for Pilot</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="/">About</a></li>
              <li><a href="/">Contact</a></li>
              <li><a href="/">Privacy Policy</a></li>
              <li><a href="/">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2024 FlexTenure. All rights reserved.</span>
          <span>Made in India 🇮🇳</span>
        </div>
      </footer>
    </>
  );
}
