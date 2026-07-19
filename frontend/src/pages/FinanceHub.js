import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

/* ---------------------------------------------------------------------
   Mock / demo data — mirrors the "Demo Mode" pattern already used in
   CustomerDashboard.js. No backend endpoints exist yet for these
   features (UPI/NPCI, credit bureau, bank-SMS parsing all require real
   regulated integrations), so everything here is illustrative UI data
   that a future API call can replace, same as MOCK_DATA elsewhere.
--------------------------------------------------------------------- */

const OVERVIEW = {
  totalBalance: 186420,
  monthlyIncome: 92000,
  monthlySpending: 54380,
  monthlySavings: 37620,
  healthScore: 78,
  healthLabel: 'Good',
};

const EXPENSE_CATEGORIES = [
  { name: 'Food', amount: 12500, color: '#f0c870', icon: '🍽️' },
  { name: 'Shopping', amount: 9800, color: '#dba84a', icon: '🛍️' },
  { name: 'Fuel', amount: 6200, color: '#c8922a', icon: '⛽' },
  { name: 'Travel', amount: 8400, color: '#2a8a7c', icon: '✈️' },
  { name: 'Entertainment', amount: 4300, color: '#a09880', icon: '🎬' },
  { name: 'Bills & Utilities', amount: 13180, color: '#6b6352', icon: '💡' },
];

const RECENT_TXNS = [
  { id: 1, merchant: 'Swiggy', category: 'Food', amount: 480, date: '18 Jul', source: 'SMS · HDFC' },
  { id: 2, merchant: 'Amazon', category: 'Shopping', amount: 2199, date: '17 Jul', source: 'SMS · ICICI' },
  { id: 3, merchant: 'Indian Oil', category: 'Fuel', amount: 1500, date: '16 Jul', source: 'SMS · SBI' },
  { id: 4, merchant: 'BookMyShow', category: 'Entertainment', amount: 700, date: '15 Jul', source: 'SMS · HDFC' },
  { id: 5, merchant: 'IRCTC', category: 'Travel', amount: 3200, date: '14 Jul', source: 'SMS · ICICI' },
];

const CREDIT = {
  score: 761,
  band: 'Very Good',
  lastUpdated: '12 Jul 2026',
  factors: [
    { label: 'Payment History', status: 'Excellent', good: true },
    { label: 'Credit Utilisation', status: '28% used', good: true },
    { label: 'Credit Age', status: '4.2 years', good: true },
    { label: 'Hard Inquiries', status: '2 in last 12 months', good: false },
  ],
  tips: [
    'Keep credit utilisation below 30% for the best impact on your score.',
    'Avoid multiple loan/card applications within a short window.',
    'Continue paying all EMIs and bills on time — this is the single biggest factor.',
  ],
};

const INVESTMENTS = [
  { name: 'Digital Gold', type: 'Gold', returns: '~8-10% p.a. (historical)', risk: 'Low-Moderate', minAmount: 100, icon: '🪙' },
  { name: 'Fixed Deposit — 1 Year', type: 'FD', returns: '7.1% p.a.', risk: 'Low', minAmount: 1000, icon: '🏦' },
  { name: 'Fixed Deposit — 3 Year', type: 'FD', returns: '7.4% p.a.', risk: 'Low', minAmount: 1000, icon: '🏦' },
  { name: 'Liquid Fund', type: 'Mutual Fund', returns: '~6.5% p.a. (historical)', risk: 'Low', minAmount: 500, icon: '💧' },
];

const INSIGHTS = [
  { icon: '🍽️', text: 'You spent ₹12,500 on food this month — 8% higher than last month.' },
  { icon: '💡', text: 'Your electricity bill increased 18% compared to last month.' },
  { icon: '💰', text: 'Based on your spending pattern, you could save ₹3,000 more this month.' },
  { icon: '🎬', text: 'Entertainment spending dropped 22% — nice work staying on budget.' },
];

const BILLS = [
  { name: 'HDFC Credit Card', type: 'Credit Card', amount: 8400, dueDate: '24 Jul', status: 'upcoming', icon: '💳' },
  { name: 'Electricity — BESCOM', type: 'Electricity', amount: 2150, dueDate: '22 Jul', status: 'upcoming', icon: '⚡' },
  { name: 'Airtel Prepaid', type: 'Mobile Recharge', amount: 599, dueDate: '20 Jul', status: 'due-soon', icon: '📱' },
  { name: 'FlexTenure EMI — iPhone 15 Pro', type: 'EMI', amount: 11242, dueDate: '12 Aug', status: 'upcoming', icon: '🧾' },
];

const MONTHLY_SPEND = [
  { month: 'Feb', amount: 48200 }, { month: 'Mar', amount: 51900 }, { month: 'Apr', amount: 43500 },
  { month: 'May', amount: 58700 }, { month: 'Jun', amount: 49800 }, { month: 'Jul', amount: 54380 },
];

const INCOME_VS_EXPENSE = [
  { month: 'Feb', income: 90000, expense: 48200 }, { month: 'Mar', income: 90000, expense: 51900 },
  { month: 'Apr', income: 91000, expense: 43500 }, { month: 'May', income: 92000, expense: 58700 },
  { month: 'Jun', income: 92000, expense: 49800 }, { month: 'Jul', income: 92000, expense: 54380 },
];

const YOY = [
  { year: '2023', amount: 512400 }, { year: '2024', amount: 587200 }, { year: '2025', amount: 601900 }, { year: '2026 (YTD)', amount: 356300 },
];

const inr = (n) => `Rs.${Number(n || 0).toLocaleString('en-IN')}`;

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'expenses', label: 'Expenses' },
  { id: 'upi', label: 'UPI Payments' },
  { id: 'credit', label: 'Credit Score' },
  { id: 'invest', label: 'Investments' },
  { id: 'insights', label: 'Insights' },
  { id: 'bills', label: 'Bill Reminders' },
  { id: 'analytics', label: 'Analytics' },
];

function Card({ children, style }) {
  return <div className="card" style={{ cursor: 'default', ...style }}>{children}</div>;
}

function SectionTitle({ children, sub }) {
  return (
    <div style={{ marginBottom: '1.25rem' }}>
      <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.1rem', marginBottom: sub ? '0.25rem' : 0 }}>{children}</h3>
      {sub && <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{sub}</p>}
    </div>
  );
}

/* ---------------------------- Overview ---------------------------- */
function OverviewTab() {
  return (
    <>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total Balance</div>
          <div className="value">{inr(OVERVIEW.totalBalance)}</div>
        </div>
        <div className="stat-card">
          <div className="label">Monthly Income</div>
          <div className="value green">{inr(OVERVIEW.monthlyIncome)}</div>
        </div>
        <div className="stat-card">
          <div className="label">Monthly Spending</div>
          <div className="value purple">{inr(OVERVIEW.monthlySpending)}</div>
        </div>
        <div className="stat-card">
          <div className="label">Monthly Savings</div>
          <div className="value green">{inr(OVERVIEW.monthlySavings)}</div>
        </div>
      </div>

      <Card>
        <SectionTitle sub="A quick pulse-check on how your money is doing overall.">Financial Health</SectionTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: 120, height: 120 }}>
            <svg viewBox="0 0 120 120" width="120" height="120">
              <circle cx="60" cy="60" r="52" fill="none" stroke="var(--border)" strokeWidth="12" />
              <circle
                cx="60" cy="60" r="52" fill="none" stroke="var(--teal, #2a8a7c)" strokeWidth="12"
                strokeDasharray={`${(OVERVIEW.healthScore / 100) * 2 * Math.PI * 52} ${2 * Math.PI * 52}`}
                strokeLinecap="round" transform="rotate(-90 60 60)"
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.5rem' }}>{OVERVIEW.healthScore}</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>/ 100</div>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '0.35rem' }}>{OVERVIEW.healthLabel} shape 👍</div>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
              You're saving about {Math.round((OVERVIEW.monthlySavings / OVERVIEW.monthlyIncome) * 100)}% of your income this month.
              Keep spending in check on Shopping and Bills to push this score higher.
            </p>
          </div>
        </div>
      </Card>
    </>
  );
}

/* ---------------------------- Expenses ---------------------------- */
function ExpensesTab() {
  const total = EXPENSE_CATEGORIES.reduce((s, c) => s + c.amount, 0);
  return (
    <>
      <Card>
        <SectionTitle sub="Auto-categorised from your bank & SMS transaction data.">This Month's Spending — {inr(total)}</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {EXPENSE_CATEGORIES.map((c) => (
            <div key={c.name}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                <span>{c.icon} {c.name}</span>
                <span style={{ fontWeight: 700 }}>{inr(c.amount)}</span>
              </div>
              <div style={{ background: 'var(--border)', borderRadius: 8, height: 8 }}>
                <div style={{ background: c.color, borderRadius: 8, height: 8, width: `${(c.amount / total) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ marginTop: '1.25rem' }}>
        <SectionTitle sub="Automatically pulled and categorised — no manual entry needed.">Recent Transactions</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {RECENT_TXNS.map((t) => (
            <div key={t.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{t.merchant}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.category} · {t.source}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>-{inr(t.amount)}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t.date}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

/* ---------------------------- UPI ---------------------------- */
function UpiTab() {
  const [modal, setModal] = useState(null); // 'scan' | 'send' | 'receive' | 'self'
  const [amount, setAmount] = useState('');
  const [success, setSuccess] = useState('');

  const closeModal = () => { setModal(null); setAmount(''); setSuccess(''); };
  const submit = (label) => {
    setSuccess(`${label} of ${inr(amount || 0)} recorded! (Demo mode)`);
    setTimeout(closeModal, 1800);
  };

  const actions = [
    { id: 'scan', icon: '📷', label: 'Scan QR', desc: 'Scan any UPI QR code to pay instantly' },
    { id: 'send', icon: '📤', label: 'Send Money', desc: 'Pay via UPI ID, number or bank account' },
    { id: 'receive', icon: '📥', label: 'Receive Money', desc: 'Share your UPI ID or QR to get paid' },
    { id: 'self', icon: '🔄', label: 'Self-Transfer', desc: 'Move money between your own accounts' },
  ];

  return (
    <>
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '1rem' }}>
          <div style={{ background: 'white', borderRadius: 20, padding: '2rem', width: '100%', maxWidth: 400, position: 'relative' }}>
            <button onClick={closeModal} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            {success ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <div style={{ fontWeight: 700, color: 'var(--green)', fontSize: '1.05rem' }}>{success}</div>
              </div>
            ) : modal === 'scan' ? (
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, marginBottom: '1rem' }}>Scan QR Code</h3>
                <div style={{ width: 200, height: 200, margin: '0 auto 1rem', border: '2px dashed var(--border)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '3rem' }}>📷</div>
                <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>Camera access required to scan a merchant's UPI QR code. (Demo preview — no live camera in this build.)</p>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, marginBottom: '0.25rem' }}>
                  {modal === 'send' ? 'Send Money' : modal === 'receive' ? 'Receive Money' : 'Self-Transfer'}
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.25rem' }}>
                  {modal === 'send' && "Enter the recipient's UPI ID and amount."}
                  {modal === 'receive' && 'Share this UPI ID or QR code to receive money.'}
                  {modal === 'self' && 'Move funds between your own linked accounts.'}
                </p>
                {modal === 'receive' ? (
                  <div style={{ background: 'var(--bg)', borderRadius: 10, padding: '1rem', textAlign: 'center', marginBottom: '1rem' }}>
                    <div style={{ fontWeight: 700 }}>{'you@upi'}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>Your demo UPI ID</div>
                  </div>
                ) : (
                  <div className="form-group" style={{ marginBottom: '1rem' }}>
                    <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {modal === 'send' ? "Recipient UPI ID / number" : 'From account'}
                    </label>
                    <input type="text" placeholder={modal === 'send' ? 'name@upi or 9XXXXXXXXX' : 'HDFC Savings •• 4821'} style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.9rem', width: '100%', outline: 'none', fontFamily: 'inherit', marginTop: '0.35rem' }} />
                  </div>
                )}
                <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>Amount (Rs.)</label>
                  <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Enter amount" style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.9rem', width: '100%', outline: 'none', fontFamily: 'inherit', marginTop: '0.35rem' }} />
                </div>
                <button className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={modal !== 'receive' && !amount} onClick={() => submit(modal === 'send' ? 'Payment' : modal === 'self' ? 'Transfer' : 'Request')}>
                  {modal === 'send' ? `Pay ${inr(amount || 0)} →` : modal === 'self' ? `Transfer ${inr(amount || 0)} →` : 'Generate Request'}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <Card>
        <SectionTitle sub="Scan, send, receive or move money between your own accounts — all via UPI.">UPI Payments</SectionTitle>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
          {actions.map((a) => (
            <button key={a.id} onClick={() => setModal(a.id)} className="card" style={{ textAlign: 'left', border: '1px solid var(--border)', background: 'var(--bg)', cursor: 'pointer' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.5rem' }}>{a.icon}</div>
              <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.2rem' }}>{a.label}</div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{a.desc}</div>
            </button>
          ))}
        </div>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '1.25rem' }}>
          Note: UPI payments require NPCI-authorised PSP integration. This is a demo UI — real money movement isn't wired up yet.
        </p>
      </Card>
    </>
  );
}

/* ---------------------------- Credit Score ---------------------------- */
function CreditTab() {
  const pct = Math.min(100, Math.round(((CREDIT.score - 300) / (900 - 300)) * 100));
  return (
    <>
      <Card>
        <SectionTitle sub={`Last updated ${CREDIT.lastUpdated}`}>Your CIBIL Score</SectionTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '3rem', color: 'var(--green)', lineHeight: 1 }}>{CREDIT.score}</div>
            <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: '0.35rem' }}>{CREDIT.band}</div>
          </div>
          <div style={{ flex: 1, minWidth: 220 }}>
            <div style={{ background: 'var(--border)', borderRadius: 8, height: 10, marginBottom: '0.4rem' }}>
              <div style={{ background: 'var(--green)', borderRadius: 8, height: 10, width: `${pct}%` }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              <span>300</span><span>900</span>
            </div>
            <button className="btn btn-outline" style={{ marginTop: '1rem' }}>View Full Credit Report</button>
          </div>
        </div>
      </Card>

      <Card style={{ marginTop: '1.25rem' }}>
        <SectionTitle>What's Affecting Your Score</SectionTitle>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
          {CREDIT.factors.map((f) => (
            <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.55rem 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: '0.88rem' }}>{f.label}</span>
              <span className={`badge ${f.good ? 'badge-green' : 'badge-yellow'}`}>{f.status}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card style={{ marginTop: '1.25rem' }}>
        <SectionTitle>Improve Your Credit Health</SectionTitle>
        <ul style={{ paddingLeft: '1.1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {CREDIT.tips.map((t, i) => (
            <li key={i} style={{ fontSize: '0.85rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{t}</li>
          ))}
        </ul>
      </Card>
    </>
  );
}

/* ---------------------------- Investments ---------------------------- */
function InvestTab() {
  return (
    <Card>
      <SectionTitle sub="Compare simple, low-risk ways to put your savings to work.">Investment Products</SectionTitle>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
              <th style={{ padding: '0.6rem 0.5rem' }}>Product</th>
              <th style={{ padding: '0.6rem 0.5rem' }}>Type</th>
              <th style={{ padding: '0.6rem 0.5rem' }}>Est. Returns</th>
              <th style={{ padding: '0.6rem 0.5rem' }}>Risk</th>
              <th style={{ padding: '0.6rem 0.5rem' }}>Min. Amount</th>
              <th style={{ padding: '0.6rem 0.5rem' }}></th>
            </tr>
          </thead>
          <tbody>
            {INVESTMENTS.map((p) => (
              <tr key={p.name} style={{ borderBottom: '1px solid var(--border)' }}>
                <td style={{ padding: '0.7rem 0.5rem', fontWeight: 600 }}>{p.icon} {p.name}</td>
                <td style={{ padding: '0.7rem 0.5rem', color: 'var(--text-muted)' }}>{p.type}</td>
                <td style={{ padding: '0.7rem 0.5rem' }}>{p.returns}</td>
                <td style={{ padding: '0.7rem 0.5rem' }}>{p.risk}</td>
                <td style={{ padding: '0.7rem 0.5rem' }}>{inr(p.minAmount)}</td>
                <td style={{ padding: '0.7rem 0.5rem' }}><button className="btn btn-primary" style={{ fontSize: '0.78rem', padding: '0.45rem 0.9rem' }}>Invest</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
        Returns shown are indicative/historical, not guaranteed. Investments are subject to market risk. Demo data only.
      </p>
    </Card>
  );
}

/* ---------------------------- Insights ---------------------------- */
function InsightsTab() {
  return (
    <Card>
      <SectionTitle sub="AI-driven observations based on your recent activity.">Smart Financial Insights</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {INSIGHTS.map((ins, i) => (
          <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', background: 'var(--bg)', borderRadius: 10, padding: '0.85rem 1rem' }}>
            <span style={{ fontSize: '1.25rem' }}>{ins.icon}</span>
            <span style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>{ins.text}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ---------------------------- Bills ---------------------------- */
function BillsTab() {
  const statusBadge = (s) => {
    const map = { 'due-soon': 'badge-yellow', upcoming: 'badge-gray', paid: 'badge-green' };
    const label = { 'due-soon': 'Due Soon', upcoming: 'Upcoming', paid: 'Paid' };
    return <span className={`badge ${map[s] || 'badge-gray'}`}>{label[s] || s}</span>;
  };
  return (
    <Card>
      <SectionTitle sub="Automatic reminders so you never miss a due date or late fee.">Bill Reminders</SectionTitle>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {BILLS.map((b) => (
          <div key={b.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.7rem 0', borderBottom: '1px solid var(--border)', flexWrap: 'wrap', gap: '0.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <span style={{ fontSize: '1.3rem' }}>{b.icon}</span>
              <div>
                <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{b.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{b.type} · Due {b.dueDate}</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{inr(b.amount)}</div>
              {statusBadge(b.status)}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ---------------------------- Analytics ---------------------------- */
function BarChart({ data, valueKey, labelKey, color = 'var(--teal, #2a8a7c)' }) {
  const max = Math.max(...data.map((d) => d[valueKey]));
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.75rem', height: 160, padding: '0.5rem 0' }}>
      {data.map((d) => (
        <div key={d[labelKey]} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.4rem' }}>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{Math.round(d[valueKey] / 1000)}k</div>
          <div style={{ width: '100%', maxWidth: 34, background: color, borderRadius: '4px 4px 0 0', height: `${(d[valueKey] / max) * 110}px` }} />
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{d[labelKey]}</div>
        </div>
      ))}
    </div>
  );
}

function AnalyticsTab() {
  const total = EXPENSE_CATEGORIES.reduce((s, c) => s + c.amount, 0);
  let cumulative = 0;
  const gradientParts = EXPENSE_CATEGORIES.map((c) => {
    const start = (cumulative / total) * 360;
    cumulative += c.amount;
    const end = (cumulative / total) * 360;
    return `${c.color} ${start}deg ${end}deg`;
  }).join(', ');

  return (
    <>
      <Card>
        <SectionTitle>Monthly Spending Trend</SectionTitle>
        <BarChart data={MONTHLY_SPEND} valueKey="amount" labelKey="month" />
      </Card>

      <Card style={{ marginTop: '1.25rem' }}>
        <SectionTitle>Category-wise Breakdown</SectionTitle>
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
          <div style={{ width: 140, height: 140, borderRadius: '50%', background: `conic-gradient(${gradientParts})`, flexShrink: 0 }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            {EXPENSE_CATEGORIES.map((c) => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.82rem' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: c.color, display: 'inline-block' }} />
                {c.name} — {Math.round((c.amount / total) * 100)}%
              </div>
            ))}
          </div>
        </div>
      </Card>

      <Card style={{ marginTop: '1.25rem' }}>
        <SectionTitle>Income vs. Expenses</SectionTitle>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem', height: 160, padding: '0.5rem 0' }}>
          {INCOME_VS_EXPENSE.map((d) => {
            const max = Math.max(...INCOME_VS_EXPENSE.map((x) => x.income));
            return (
              <div key={d.month} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '4px', alignItems: 'flex-end', height: 110 }}>
                  <div title={`Income ${inr(d.income)}`} style={{ width: 12, background: 'var(--green, #10b981)', borderRadius: '3px 3px 0 0', height: `${(d.income / max) * 110}px` }} />
                  <div title={`Expense ${inr(d.expense)}`} style={{ width: 12, background: 'var(--gold, #c8922a)', borderRadius: '3px 3px 0 0', height: `${(d.expense / max) * 110}px` }} />
                </div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>{d.month}</div>
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', gap: '1.25rem', marginTop: '0.75rem', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
          <span><span style={{ width: 10, height: 10, background: 'var(--green, #10b981)', display: 'inline-block', borderRadius: 2, marginRight: 6 }} />Income</span>
          <span><span style={{ width: 10, height: 10, background: 'var(--gold, #c8922a)', display: 'inline-block', borderRadius: 2, marginRight: 6 }} />Expense</span>
        </div>
      </Card>

      <Card style={{ marginTop: '1.25rem' }}>
        <SectionTitle>Year-over-Year Trend</SectionTitle>
        <BarChart data={YOY} valueKey="amount" labelKey="year" color="var(--gold, #c8922a)" />
      </Card>
    </>
  );
}

/* ---------------------------- Main ---------------------------- */
export default function FinanceHub() {
  const { user } = useAuth();
  const [tab, setTab] = useState('overview');

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Finance Hub</h1>
        <p>Hi {user?.name?.split(' ')[0] || 'there'} — your full financial picture, in one place</p>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.75rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.75rem' }}>
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`btn ${tab === t.id ? 'btn-primary' : 'btn-outline'}`}
            style={{ fontSize: '0.8rem', padding: '0.5rem 0.9rem' }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'overview' && <OverviewTab />}
      {tab === 'expenses' && <ExpensesTab />}
      {tab === 'upi' && <UpiTab />}
      {tab === 'credit' && <CreditTab />}
      {tab === 'invest' && <InvestTab />}
      {tab === 'insights' && <InsightsTab />}
      {tab === 'bills' && <BillsTab />}
      {tab === 'analytics' && <AnalyticsTab />}
    </div>
  );
}
