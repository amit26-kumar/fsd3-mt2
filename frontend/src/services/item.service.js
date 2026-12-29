const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}/items${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getItems = () => request('');
export const getItem = (id) => request(`/${id}`);
export const createItem = (item) =>
  request('', { method: 'POST', body: JSON.stringify(item) });
export const updateItem = (id, updates) =>
  request(`/${id}`, { method: 'PUT', body: JSON.stringify(updates) });
export const deleteItem = (id) => request(`/${id}`, { method: 'DELETE' });
