import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

export default function NewItem() {
  const [form, setForm] = useState({ item_name: '', description: '', quantity: 1 });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await apiFetch('/items', {
        method: 'POST',
        body: JSON.stringify({ ...form, quantity: Number(form.quantity) }),
      });
      void navigate('/inventory');
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h1>New Item</h1>
      <form className="form item-edit" onSubmit={handleSubmit}>
        <label>
          Name
          <input name="item_name" value={form.item_name} onChange={handleChange} required />
        </label>
        <label>
          Description
          <textarea name="description" rows={6} value={form.description} onChange={handleChange} />
        </label>
        <label>
          Quantity
          <input
            name="quantity"
            type="number"
            min="0"
            step="1"
            value={form.quantity}
            onChange={handleChange}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <div className="button-row">
          <button type="submit" className="button" disabled={submitting}>
            {submitting ? 'Creating...' : 'Create Item'}
          </button>
          <button type="button" className="button" onClick={() => navigate(-1)}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}
