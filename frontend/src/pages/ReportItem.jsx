import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (form) => {
    setSubmitting(true);
    setError('');
    try {
      await createItem(form);
      navigate('/browse', { state: { message: 'Report submitted successfully.' } });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page narrow-page">
      <div className="page-heading"><div><span className="eyebrow">New report</span><h1>Report an Item</h1></div></div>
      {error && <div className="error-message">{error}</div>}
      <ItemForm onSubmit={handleSubmit} submitting={submitting} />
    </main>
  );
}

export default ReportItem;
