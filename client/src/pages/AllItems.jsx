import { useEffect, useState } from 'react';
import { apiFetch } from '../api';
import ItemList from '../components/ItemList';

export default function AllItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let ignore = false;

    apiFetch('/items')
      .then((data) => {
        if (!ignore) setItems(data);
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
  }, []);

  return (
    <section>
      <h1>All Items</h1>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: '#e5484d' }}>{error}</p>}
      {!loading && !error && <ItemList items={items} />}
    </section>
  );
}
