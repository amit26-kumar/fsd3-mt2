import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import { getItem, updateItem } from '../services/item.service';

function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    getItem(id).then(setItem).catch((err) => setError(err.message));
  }, [id]);

  const changeStatus = async (status) => {
    setSaving(true);
    setError('');
    try {
      setItem(await updateItem(id, { status }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (error) return <main className="page"><div className="error-message">{error}</div><Link to="/browse">Back to Browse</Link></main>;
  if (!item) return <main className="page"><div className="empty-state">Loading item details...</div></main>;

  return (
    <main className="page narrow-page">
      <Link className="back-link" to="/browse">← Back to Browse</Link>
      <article className="details-card">
        <div className="card-top"><span className="type-label">{item.reportType}</span><StatusBadge status={item.status} /></div>
        <h1>{item.itemName}</h1>
        <p className="details-description">{item.description}</p>
        <dl className="details-grid">
          <div><dt>Category</dt><dd>{item.category}</dd></div>
          <div><dt>Location</dt><dd>{item.location}</dd></div>
          <div><dt>Report Date</dt><dd>{new Date(item.reportDate).toLocaleDateString()}</dd></div>
          <div><dt>Student</dt><dd>{item.studentName}</dd></div>
          <div><dt>Roll Number</dt><dd>{item.rollNumber}</dd></div>
          <div><dt>Contact Email</dt><dd>{item.contactEmail}</dd></div>
        </dl>
        <div className="status-actions">
          <span>Update status</span>
          {['Open', 'Claimed', 'Returned'].map((status) => (
            <button key={status} type="button" className={item.status === status ? 'primary-button' : 'secondary-button'} onClick={() => changeStatus(status)} disabled={saving || item.status === status}>{status}</button>
          ))}
        </div>
      </article>
    </main>
  );
}

export default ItemDetails;
