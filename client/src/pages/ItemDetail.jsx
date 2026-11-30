import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { apiFetch } from '../api';
import { useAuth } from '../AuthContext';

export default function ItemDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ item_name: '', description: '', quantity: 0 });
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState('');

  useEffect(() => {
    let ignore = false;

    apiFetch(`/items/${id}`)
      .then((data) => {
        if (!ignore) setItem(data);
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [id]);

  const isOwner = user && item && user.id === item.user_id;

  function startEditing() {
    setDraft({
      item_name: item.item_name,
      description: item.description ?? '',
      quantity: item.quantity,
    });
    setActionError('');
    setEditing(true);
  }

  function handleChange(e) {
    setDraft({ ...draft, [e.target.name]: e.target.value });
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setActionError('');
    try {
      const updated = await apiFetch(`/items/${item.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ ...draft, quantity: Number(draft.quantity) }),
      });
      setItem(updated);
      setEditing(false);
    } catch (err) {
      setActionError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!window.confirm(`Delete "${item.item_name}"? This can't be undone.`)) return;
    setActionError('');
    try {
      await apiFetch(`/items/${item.id}`, { method: 'DELETE' });
      void navigate('/inventory');
    } catch (err) {
      setActionError(err.message);
    }
  }

  if (loading) return <p>Loading...</p>;

  if (error) {
    return (
      <section>
        <p className="error">{error}</p>
        <Link to="/items">← Back to all items</Link>
      </section>
    );
  }

  return (
    <section>
      <Link to="/items">← Back to all items</Link>

      {editing ? (
        <form className="form item-edit" onSubmit={handleSave}>
          <label>
            Name
            <input name="item_name" value={draft.item_name} onChange={handleChange} required />
          </label>
          <label>
            Description
            <textarea
              name="description"
              rows={6}
              value={draft.description}
              onChange={handleChange}
            />
          </label>
          <label>
            Quantity
            <input
              name="quantity"
              type="number"
              min="0"
              step="1"
              value={draft.quantity}
              onChange={handleChange}
              required
            />
          </label>
          {actionError && <p className="error">{actionError}</p>}
          <div className="button-row">
            <button type="submit" className="button" disabled={saving}>
              {saving ? 'Saving...' : 'Save'}
            </button>
            <button
              type="button"
              className="button"
              onClick={() => setEditing(false)}
              disabled={saving}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <h1>{item.item_name}</h1>
          <p style={{ whiteSpace: 'pre-wrap' }}>{item.description}</p>
          <p>Quantity: {item.quantity}</p>
          {actionError && <p className="error">{actionError}</p>}
          {isOwner && (
            <div className="button-row">
              <button className="button" onClick={startEditing}>
                Edit
              </button>
              <button className="button button-danger" onClick={handleDelete}>
                Delete
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
