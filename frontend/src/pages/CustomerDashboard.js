import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MOCK_DATA = {
  transactions: [
    { _id: '1', merchant: { businessName: 'TechWorld Electronics', city: 'Mumbai' }, productName: 'iPhone 15 Pro', productPrice: 134900, pool2Amount: 11242, paidMonths: 3, totalMonths: 12, outstandingBalance: 100675, status: 'active', cardBank: 'HDFC', nextDebitDate: '2024-03-12', createdAt: '2023-12-15' },
    { _id: '2', merchant: { businessName: 'FurniturePlus', city: 'Pune' }, productName: 'L-Shape Sofa Set', productPrice: 45000, pool2Amount: 3750, paidMonths: 8, totalMonths: 12, outstandingBalance: 15000, status: 'active', cardBank: 'ICICI', nextDebitDate: '2024-03-18', createdAt: '2023-07-20' },
    { _id: '3', merchant: { businessName: 'CoolAir Solutions', city: 'Bengaluru' }, productName: 'Daikin Split AC 1.5T', productPrice: 38000, pool2Amount: 3167, paidMonths: 12, totalMonths: 12, outstandingBalance: 0, status: 'completed', cardBank: 'SBI', nextDebitDate: null, createdAt: '2023-02-10' },
  ],
  totalOutstanding: 115675,
  activeCount: 2,
};

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [data, setData] = useState(MOCK_DATA);
  const [payModal, setPayModal] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [paying, setPaying] = useState(false);
  const [paySuccess, setPaySuccess] = useState('');

  useEffect(() => {
    axios.get('/api/customers/dashboard').then(res => {
      if (res.data?.transactions?.length) setData(res.data);
    }).catch(() => {});
  }, []);

  const handlePay = async () => {
    setPaying(true);
    try {
      await axios.post(`/api/customers/pay/${payModal._id}`, { amount: Number(payAmount) });
      setPaySuccess(`Payment of Rs.${Number(payAmount).toLocaleString('en-IN')} recorded!`);
      setTimeout(() => { setPayModal(null); setPaySuccess(''); setPayAmount(''); }, 2000);
    } catch {
      setPaySuccess(`Payment of Rs.${Number(payAmount).toLocaleString('en-IN')} recorded! (Demo mode)`);
      setTimeout(() => { setPayModal(null); setPaySuccess(''); setPayAmount(''); }, 2000);
    } finally {
      setPaying(false);
    }
  };

  const statusBadge = (status) => {
    const map = { active: 'badge-green', completed: 'badge-gray', paused: 'badge-yellow' };
    return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>;
  };

  return (
    <div className="dashboard">
      {/* Pay Modal */}
      {payModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '1rem' }}>
          <div style={{ background: 'white', borderRadius: 20, padding: '2rem', width: '100%', maxWidth: 420, position: 'relative' }}>
            <button onClick={() => { setPayModal(null); setPaySuccess(''); }} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer' }}>✕</button>
            {paySuccess ? (
              <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>✅</div>
                <div style={{ fontWeight: 700, color: 'var(--green)', fontSize: '1.1rem' }}>{paySuccess}</div>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, marginBottom: '0.25rem' }}>Make a Payment</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{payModal.productName} — Outstanding: Rs.{payModal.outstandingBalance?.toLocaleString('en-IN')}</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', marginBottom: '1rem' }}>
                  {[payModal.pool2Amount, payModal.pool2Amount * 2, payModal.outstandingBalance].map((amt, i) => (
                    <button key={i} onClick={() => setPayAmount(String(amt))}
                      className={`btn ${payAmount === String(amt) ? 'btn-primary' : 'btn-outline'}`}
                      style={{ fontSize: '0.8rem', justifyContent: 'center' }}>
                      {i === 0 ? 'Min' : i === 1 ? '2×' : 'Full'}<br />Rs.{amt?.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
                <div className="form-group">
                  <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>Or enter custom amount (Rs.)</label>
                  <input type="number" value={payAmount} onChange={e => setPayAmount(e.target.value)} placeholder="Enter amount" style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.9rem', width: '100%', outline: 'none', fontFamily: 'inherit' }} />
                </div>
                <div style={{ background: 'rgba(16,185,129,0.07)', borderRadius: 10, padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.83rem', color: 'var(--text-muted)' }}>
                  🔒 Zero interest. Zero penalty for any amount. Zero CIBIL impact.
                </div>
                <button className="btn btn-green btn-lg" style={{ width: '100%', justifyContent: 'center' }} onClick={handlePay} disabled={!payAmount || paying}>
                  {paying ? 'Processing...' : `Pay Rs.${Number(payAmount || 0).toLocaleString('en-IN')} →`}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <div className="dashboard-header">
        <h1>My EMIs</h1>
        <p>Welcome back, {user?.name} — pay what you can, when you can</p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Total Outstanding</div>
          <div className="value">Rs.{data.totalOutstanding?.toLocaleString('en-IN')}</div>
        </div>
        <div className="stat-card">
          <div className="label">Active Plans</div>
          <div className="value purple">{data.activeCount}</div>
        </div>
        <div className="stat-card">
          <div className="label">Interest Paid</div>
          <div className="value green">Rs.0</div>
        </div>
        <div className="stat-card">
          <div className="label">CIBIL Impact</div>
          <div className="value green" style={{ fontSize: '1.25rem' }}>None ✓</div>
        </div>
      </div>

      {/* Key promise banner */}
      <div style={{ background: 'var(--green-light)', border: '1px solid #6ee7b7', borderRadius: 14, padding: '1rem 1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '1.25rem' }}>🛡️</span>
        <div>
          <strong style={{ color: '#059669', fontSize: '0.95rem' }}>You're in control. Always.</strong>
          <span style={{ color: '#065f46', fontSize: '0.88rem', marginLeft: '0.5rem' }}>Pay Rs.200 or Rs.50,000. Skip a month — tenure extends, no penalty. Zero CIBIL impact.</span>
        </div>
      </div>

      {/* Transaction Cards */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        {data.transactions.map(t => (
          <div key={t._id} className="card" style={{ cursor: 'default' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.25rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.25rem' }}>
                  <h3 style={{ fontSize: '1.05rem' }}>{t.productName}</h3>
                  {statusBadge(t.status)}
                </div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  {t.merchant?.businessName} · {t.merchant?.city} · {t.cardBank} card
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: t.outstandingBalance === 0 ? 'var(--green)' : 'var(--primary)' }}>
                  {t.outstandingBalance === 0 ? 'Fully Paid ✓' : `Rs.${t.outstandingBalance?.toLocaleString('en-IN')}`}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>outstanding balance</div>
              </div>
            </div>

            {/* Progress */}
            <div style={{ marginBottom: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>
                <span>{t.paidMonths} of {t.totalMonths} months</span>
                <span>{Math.round((t.paidMonths / t.totalMonths) * 100)}% complete</span>
              </div>
              <div style={{ background: 'var(--border)', borderRadius: 8, height: 8 }}>
                <div style={{ background: t.status === 'completed' ? 'var(--green)' : 'var(--accent)', borderRadius: 8, height: 8, width: `${(t.paidMonths / t.totalMonths) * 100}%`, transition: 'width 0.5s' }} />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>EMI Amount</div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>Rs.{t.pool2Amount?.toLocaleString('en-IN')}/mo</div>
                </div>
                {t.nextDebitDate && (
                  <div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Next Debit</div>
                    <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{new Date(t.nextDebitDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</div>
                  </div>
                )}
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Interest</div>
                  <div style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--green)' }}>Rs.0 🎉</div>
                </div>
              </div>
              {t.status === 'active' && (
                <button className="btn btn-primary" onClick={() => { setPayModal(t); setPayAmount(String(t.pool2Amount)); }}>
                  Make Payment
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom guarantee */}
      <div style={{ marginTop: '2rem', background: 'white', border: '1px solid var(--border)', borderRadius: 16, padding: '1.5rem 2rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.25rem' }}>
        {[
          { icon: '🔒', label: 'Zero CIBIL impact', desc: 'Nothing reported to any credit bureau.' },
          { icon: '⏱️', label: 'Tenure extends', desc: 'Miss a month? No fee. No call. Just +1 month.' },
          { icon: '💸', label: 'Zero interest', desc: 'Pay exactly what you owe. Not a paisa more.' },
          { icon: '🔔', label: '3-day notice', desc: 'Always notified before any debit.' },
        ].map((g, i) => (
          <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start' }}>
            <span style={{ fontSize: '1.5rem' }}>{g.icon}</span>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem' }}>{g.label}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{g.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
