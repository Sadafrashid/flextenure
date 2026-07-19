import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MOCK_TRANSACTIONS = [
  { _id: '1', customer: { name: 'Rahul Sharma', email: 'rahul@demo.com' }, productName: 'Samsung TV 55"', productPrice: 45000, pool2Amount: 3750, paidMonths: 3, totalMonths: 12, outstandingBalance: 33750, status: 'active', cardBank: 'HDFC', createdAt: '2024-01-15' },
  { _id: '2', customer: { name: 'Priya S.', email: 'priya@demo.com' }, productName: 'iPhone 15', productPrice: 79000, pool2Amount: 6583, paidMonths: 5, totalMonths: 12, outstandingBalance: 46250, status: 'active', cardBank: 'ICICI', createdAt: '2024-01-08' },
  { _id: '3', customer: { name: 'Arjun Mehta', email: 'arjun@demo.com' }, productName: 'LG Refrigerator', productPrice: 28000, pool2Amount: 2333, paidMonths: 12, totalMonths: 12, outstandingBalance: 0, status: 'completed', cardBank: 'SBI', createdAt: '2023-12-01' },
  { _id: '4', customer: { name: 'Neha Kapoor', email: 'neha@demo.com' }, productName: 'Dell Laptop', productPrice: 62000, pool2Amount: 5167, paidMonths: 1, totalMonths: 12, outstandingBalance: 56833, status: 'active', cardBank: 'Axis', createdAt: '2024-02-01' },
];

function NewSaleModal({ onClose, onSuccess }) {
  const [form, setForm] = useState({ customerEmail: '', productName: '', productPrice: '', cardLast4: '', cardBank: 'HDFC', totalMonths: 12 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post('/api/transactions', { ...form, productPrice: Number(form.productPrice) });
      onSuccess();
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create sale. In demo mode, this requires a running backend.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '1rem' }}>
      <div style={{ background: 'white', borderRadius: 20, padding: '2rem', width: '100%', maxWidth: 500, position: 'relative' }}>
        <button onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer', color: 'var(--text-muted)' }}>✕</button>
        <h3 style={{ fontFamily: 'Sora, sans-serif', fontWeight: 800, marginBottom: '0.25rem', color: 'var(--primary)' }}>New Sale</h3>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Create a FlexTenure transaction for a customer</p>
        {error && <div className="alert alert-error" style={{ fontSize: '0.85rem' }}>{error}</div>}
        <form onSubmit={handleSubmit}>
          {[
            { name: 'customerEmail', label: 'Customer Email', type: 'email', placeholder: 'customer@email.com' },
            { name: 'productName', label: 'Product Name', type: 'text', placeholder: 'e.g. Samsung TV 55"' },
            { name: 'productPrice', label: 'Product Price (Rs.)', type: 'number', placeholder: '10000' },
            { name: 'cardLast4', label: 'Card Last 4 Digits', type: 'text', placeholder: '1234' },
          ].map(f => (
            <div className="form-group" key={f.name}>
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>{f.label}</label>
              <input {...f} value={form[f.name]} onChange={handleChange} required style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.7rem 1rem', fontSize: '0.9rem', width: '100%', outline: 'none', fontFamily: 'inherit' }} />
            </div>
          ))}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="form-group">
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>Card Bank</label>
              <select name="cardBank" value={form.cardBank} onChange={handleChange} style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.7rem 1rem', fontSize: '0.9rem', width: '100%', outline: 'none', fontFamily: 'inherit' }}>
                {['HDFC', 'ICICI', 'Axis', 'SBI', 'Kotak', 'Yes Bank'].map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)' }}>Tenure (months)</label>
              <select name="totalMonths" value={form.totalMonths} onChange={handleChange} style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: 10, padding: '0.7rem 1rem', fontSize: '0.9rem', width: '100%', outline: 'none', fontFamily: 'inherit' }}>
                {[3, 6, 9, 12, 18, 24].map(m => <option key={m} value={m}>{m} months</option>)}
              </select>
            </div>
          </div>
          {form.productPrice && (
            <div style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 10, padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
              <strong style={{ color: 'var(--green)' }}>Working Capital Preview</strong><br />
              Day 1 security deposit: <strong>Rs.{Number(form.productPrice).toLocaleString('en-IN')}</strong><br />
              Monthly EMI (Pool 2): <strong>Rs.{Math.round(Number(form.productPrice) / form.totalMonths).toLocaleString('en-IN')}</strong><br />
              Total working capital held: <strong>Rs.{(Number(form.productPrice) * 2).toLocaleString('en-IN')}</strong>
            </div>
          )}
          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%', justifyContent: 'center' }} disabled={loading}>
            {loading ? 'Creating...' : 'Create FlexTenure Sale →'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default function MerchantDashboard() {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState(MOCK_TRANSACTIONS);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    axios.get('/api/transactions').then(res => {
      if (res.data?.length) setTransactions(res.data);
    }).catch(() => {});
  }, []);

  const filtered = activeTab === 'all' ? transactions : transactions.filter(t => t.status === activeTab);

  const totalWorkingCapital = transactions.filter(t => t.status === 'active').reduce((a, t) => a + (t.productPrice || 0) * 2, 0);
  const activeCount = transactions.filter(t => t.status === 'active').length;
  const monthlyVolume = transactions.reduce((a, t) => a + (t.pool2Amount || 0), 0);

  const statusBadge = status => {
    const map = { active: 'badge-green', completed: 'badge-gray', paused: 'badge-yellow', defaulted: 'badge-red' };
    return <span className={`badge ${map[status] || 'badge-gray'}`}>{status}</span>;
  };

  return (
    <div className="dashboard">
      {showModal && <NewSaleModal onClose={() => setShowModal(false)} onSuccess={() => { setShowModal(false); }} />}

      <div className="dashboard-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1>Merchant Dashboard</h1>
          <p>Welcome back, {user?.name} — your working capital summary</p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => setShowModal(true)}>+ New Sale</button>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="label">Working Capital</div>
          <div className="value green">Rs.{totalWorkingCapital.toLocaleString('en-IN')}</div>
        </div>
        <div className="stat-card">
          <div className="label">Active Customers</div>
          <div className="value purple">{activeCount}</div>
        </div>
        <div className="stat-card">
          <div className="label">Monthly Pool 2 Flow</div>
          <div className="value">Rs.{monthlyVolume.toLocaleString('en-IN')}</div>
        </div>
        <div className="stat-card">
          <div className="label">Platform Cost</div>
          <div className="value" style={{ fontSize: '1.5rem' }}>Rs.200 <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 400 }}>/mo</span></div>
        </div>
      </div>

      {/* Working Capital Banner */}
      <div style={{ background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-dark) 100%)', borderRadius: 16, padding: '1.5rem 2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', color: 'white' }}>
        <div>
          <div style={{ fontSize: '0.8rem', opacity: 0.8, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 1 }}>Traditional Bank EMI would cost you</div>
          <div style={{ fontFamily: 'Sora, sans-serif', fontSize: '2rem', fontWeight: 800, margin: '0.25rem 0' }}>Rs.{(activeCount * 3000).toLocaleString('en-IN')}</div>
          <div style={{ opacity: 0.8, fontSize: '0.9rem' }}>vs Rs.200/month with FlexTenure — you save Rs.{(activeCount * 3000 - 200).toLocaleString('en-IN')}</div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 12, padding: '1rem 1.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Sora, sans-serif' }}>Rs.200</div>
          <div style={{ opacity: 0.8, fontSize: '0.8rem' }}>your actual cost this month</div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="table-card">
        <div className="table-card-header">
          <h3>All Transactions</h3>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            {['all', 'active', 'completed'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`btn ${activeTab === tab ? 'btn-primary' : 'btn-ghost'}`}
                style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Price</th>
                <th>EMI/month</th>
                <th>Progress</th>
                <th>Outstanding</th>
                <th>Bank</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(t => (
                <tr key={t._id}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: '0.88rem' }}>{t.customer?.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.customer?.email}</div>
                  </td>
                  <td>{t.productName}</td>
                  <td style={{ fontWeight: 600 }}>Rs.{t.productPrice?.toLocaleString('en-IN')}</td>
                  <td>Rs.{t.pool2Amount?.toLocaleString('en-IN')}</td>
                  <td>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: 4 }}>{t.paidMonths}/{t.totalMonths} months</div>
                    <div style={{ background: 'var(--border)', borderRadius: 4, height: 6, width: 100 }}>
                      <div style={{ background: t.status === 'completed' ? 'var(--green)' : 'var(--accent)', borderRadius: 4, height: 6, width: `${(t.paidMonths / t.totalMonths) * 100}%`, transition: 'width 0.4s' }} />
                    </div>
                  </td>
                  <td style={{ fontWeight: 600, color: t.outstandingBalance === 0 ? 'var(--green)' : 'inherit' }}>
                    {t.outstandingBalance === 0 ? 'Paid ✓' : `Rs.${t.outstandingBalance?.toLocaleString('en-IN')}`}
                  </td>
                  <td>{t.cardBank}</td>
                  <td>{statusBadge(t.status)}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={8} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '2rem' }}>No transactions found</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
