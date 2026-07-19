import React, { useState } from 'react';

const allFaqs = [
  {
    category: 'General',
    items: [
      { q: 'Is FlexTenure a loan product?', a: 'No. FlexTenure does not create a loan. It uses a security deposit and a monthly subscription structure. Nobody pays interest because no interest is charged anywhere in the model. The product price you pay on Day 1 is the only amount you ever pay for the product.' },
      { q: 'How is FlexTenure different from a bank EMI?', a: 'Bank no-cost EMI costs merchants Rs.2,500–4,000 per sale and delays working capital. FlexTenure costs Rs.200/month, gives merchants double working capital on Day 1, works on any credit card, and doesn\'t create a loan or CIBIL entry.' },
      { q: 'Is this available across India?', a: 'FlexTenure currently operates in select cities with a 90-day pilot model. Apply with your location and we\'ll confirm availability within 24 hours.' },
    ]
  },
  {
    category: 'For Customers',
    items: [
      { q: 'What happens if I miss a payment?', a: 'Nothing bad. Your balance stays the same. Your tenure extends by one month. No penalty is charged. No fee is added. No call is made. The cycle simply continues from the next month.' },
      { q: 'Does FlexTenure affect my CIBIL score?', a: 'No. FlexTenure does not create a loan. Nothing is reported to any credit bureau. Your CIBIL score is completely unaffected by using FlexTenure, whether you pay every month or not.' },
      { q: 'Which credit cards are accepted?', a: 'HDFC, ICICI, Axis, SBI, Kotak, Yes Bank — any credit card you already carry. No new card application. No waiting for approval. Start today.' },
      { q: 'Can I pay more than the minimum EMI amount?', a: 'Yes. You choose. Pay Rs.200 one month, Rs.5,000 the next. Zero interest charged. Zero penalty applied. Your balance reduces exactly by what you paid. Tenure extends, not penalises.' },
      { q: 'What is the FlexTenure billing cycle?', a: 'The platform debits an amount the day after your credit card bill is generated. This is used as merchant working capital and flows back through the payment system when you pay your EMI.' },
      { q: 'Will I receive advance notice before a debit?', a: 'Yes. You get a notification 3 days before any debit. Full visibility in the app at all times. No surprises. Ever.' },
    ]
  },
  {
    category: 'For Merchants',
    items: [
      { q: 'How does the 90-day free pilot work?', a: 'Apply using the form on our homepage. We\'ll contact you within 24 hours. You\'ll be set up in one store — no complicated approval, no setup fee. After 90 days, you decide if you want to continue at Rs.200/month.' },
      { q: 'How much working capital does FlexTenure give me?', a: 'For a Rs.10,000 product, you receive Rs.10,000 immediately as security deposit (Pool 1). Then each month, Rs.833 flows in as fresh working capital (Pool 2). You hold approximately Rs.20,000 for 19 days every month — all for Rs.200.' },
      { q: 'What does it cost me per transaction?', a: 'Nothing per transaction. FlexTenure is a flat Rs.200/month per store — not a percentage of each sale. Sell 100 products in a month or 1, your cost is the same.' },
      { q: 'Do I need to integrate any payment gateway?', a: 'No complicated integration required. The 90-day pilot is designed to start with minimal setup. Our team handles onboarding and configuration.' },
      { q: 'What happens if a customer defaults completely?', a: 'The security deposit (Pool 1) you received on Day 1 protects you. Our collections process handles customer follow-up without involving you. Your working capital is not affected.' },
    ]
  }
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

export default function FAQ() {
  return (
    <>
      <section className="section" style={{ background: 'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(108,99,255,0.1) 0%, transparent 70%)', textAlign: 'center', paddingBottom: '2rem' }}>
        <div className="container">
          <div className="section-label">FAQ</div>
          <h1 className="section-title">No catch. No fine print.</h1>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Everything you need to know — for merchants and customers alike.
          </p>
        </div>
      </section>

      {allFaqs.map((section, si) => (
        <section key={si} className={si % 2 === 0 ? 'section section-alt' : 'section'}>
          <div className="container" style={{ maxWidth: 760 }}>
            <div className="section-label">{section.category}</div>
            {section.items.map((item, i) => <FAQItem key={i} {...item} />)}
          </div>
        </section>
      ))}

      <section style={{ background: 'var(--accent)', padding: '4rem 5%', textAlign: 'center' }}>
        <h2 style={{ color: 'white', fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Still have questions?</h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', marginBottom: '2rem' }}>We respond within 24 hours. No bots. No scripts.</p>
        <a href="mailto:hello@flextenure.com" className="btn btn-xl" style={{ background: 'white', color: 'var(--accent)', fontWeight: 700 }}>Email Us →</a>
      </section>
    </>
  );
}
