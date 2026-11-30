import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';
import { useAuth } from '../AuthContext';

const fields = [
  { name: 'first_name', label: 'First name' },
  { name: 'last_name', label: 'Last name' },
  { name: 'username', label: 'Username' },
  { name: 'password', label: 'Password', type: 'password' },
];

export default function Register() {
  const [form, setForm] = useState({ first_name: '', last_name: '', username: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { saveSession } = useAuth();
  const navigate = useNavigate();

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const session = await apiFetch('/users', {
        method: 'POST',
        body: JSON.stringify(form),
      });
      saveSession(session);
      void navigate('/inventory');
    } catch (err) {
      setError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <section>
      <h1>Create Account</h1>
      <form onSubmit={handleSubmit} className="form">
        {fields.map(({ name, label, type = 'text' }) => (
          <label key={name}>
            {label}
            <input name={name} type={type} value={form[name]} onChange={handleChange} required />
          </label>
        ))}
        {error && <p className="error">{error}</p>}
        <button type="submit" className="button" disabled={submitting}>
          {submitting ? 'Creating account...' : 'Create Account'}
        </button>
      </form>
      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </section>
  );
}
