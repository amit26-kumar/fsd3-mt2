import { useEffect, useState } from 'react';
import { getDashboard } from '../services/dashboard.service';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboard().then(setStats).catch((err) => setError(err.message));
  }, []);

  const cards = stats ? [
    ['Total Reports', stats.total],
    ['Lost Items', stats.lost],
    ['Found Items', stats.found],
    ['Open Reports', stats.open],
    ['Returned Items', stats.returned],
  ] : [];

  return (
    <main className="page">
      <div className="page-heading"><div><span className="eyebrow">Overview</span><h1>Campus Dashboard</h1></div></div>
      {error && <div className="error-message">{error}</div>}
      {!stats && !error && <div className="empty-state">Loading dashboard...</div>}
      <div className="stat-grid">
        {cards.map(([label, value]) => (
          <section className="stat-card" key={label}><strong>{value}</strong><span>{label}</span></section>
        ))}
      </div>
    </main>
  );
}

export default Dashboard;
