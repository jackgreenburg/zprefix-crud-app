import { Link } from 'react-router-dom';

function truncate(text, max = 100) {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max)}...` : text;
}

export default function ItemCard({ item }) {
  return (
    <Link
      to={`/items/${item.id}`}
      style={{
        display: 'block',
        padding: '1rem',
        border: '1px solid #ccc',
        borderRadius: '8px',
        color: 'inherit',
        textDecoration: 'none',
      }}
    >
      <h2 style={{ marginTop: 0, fontSize: '1.2rem' }}>{item.item_name}</h2>
      <p>{truncate(item.description)}</p>
      <p>Quantity: {item.quantity}</p>
    </Link>
  );
}
