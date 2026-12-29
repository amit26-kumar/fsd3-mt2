import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ItemList from '../components/ItemList';
import { deleteItem, getItems } from '../services/item.service';

function BrowseItems() {
  const { state } = useLocation();
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [reportType, setReportType] = useState('All');
  const [category, setCategory] = useState('All');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadItems = () => getItems().then(setItems).catch((err) => setError(err.message)).finally(() => setLoading(false));

  useEffect(() => { loadItems(); }, []);

  const filteredItems = useMemo(() => items.filter((item) => {
    const matchesName = item.itemName.toLowerCase().includes(search.toLowerCase());
    const matchesType = reportType === 'All' || item.reportType === reportType;
    const matchesCategory = category === 'All' || item.category === category;
    return matchesName && matchesType && matchesCategory;
  }), [items, search, reportType, category]);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this item report?')) return;
    try {
      await deleteItem(id);
      setItems((current) => current.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page">
      <div className="page-heading"><div><span className="eyebrow">All reports</span><h1>Browse Items</h1></div></div>
      {state?.message && <div className="success-message" role="status">{state.message}</div>}
      {error && <div className="error-message">{error}</div>}
      <div className="filters">
        <input type="search" placeholder="Search by item name..." value={search} onChange={(event) => setSearch(event.target.value)} />
        <select value={reportType} onChange={(event) => setReportType(event.target.value)}><option>All</option><option>Lost</option><option>Found</option></select>
        <select value={category} onChange={(event) => setCategory(event.target.value)}><option>All</option><option>Electronics</option><option>ID Card</option><option>Books</option><option>Bags</option><option>Accessories</option><option>Other</option></select>
      </div>
      {loading ? <div className="empty-state">Loading reports...</div> : <ItemList items={filteredItems} onDelete={handleDelete} />}
    </main>
  );
}

export default BrowseItems;
