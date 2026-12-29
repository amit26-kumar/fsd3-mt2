import { useState } from 'react';

const initialForm = {
  itemName: '',
  description: '',
  reportType: 'Lost',
  category: 'Electronics',
  location: '',
  reportDate: new Date().toISOString().slice(0, 10),
  studentName: '',
  rollNumber: '',
  contactEmail: '',
};

function ItemForm({ onSubmit, submitting }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    await onSubmit(form);
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <label>Item Name<input name="itemName" value={form.itemName} onChange={handleChange} required /></label>
      <label>Description<textarea name="description" value={form.description} onChange={handleChange} required /></label>
      <div className="form-grid">
        <label>Report Type<select name="reportType" value={form.reportType} onChange={handleChange}><option>Lost</option><option>Found</option></select></label>
        <label>Category<select name="category" value={form.category} onChange={handleChange}><option>Electronics</option><option>ID Card</option><option>Books</option><option>Bags</option><option>Accessories</option><option>Other</option></select></label>
        <label>Location<input name="location" value={form.location} onChange={handleChange} required /></label>
        <label>Report Date<input type="date" name="reportDate" value={form.reportDate} onChange={handleChange} required /></label>
        <label>Student Name<input name="studentName" value={form.studentName} onChange={handleChange} required /></label>
        <label>Roll Number<input name="rollNumber" value={form.rollNumber} onChange={handleChange} required /></label>
      </div>
      <label>Contact Email<input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange} required /></label>
      <button className="primary-button" type="submit" disabled={submitting}>{submitting ? 'Submitting...' : 'Submit Report'}</button>
    </form>
  );
}

export default ItemForm;
