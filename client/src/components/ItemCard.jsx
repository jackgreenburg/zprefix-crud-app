import { Link } from 'react-router-dom';

function truncate(text, max = 100) {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max)}...` : text;
}

export default function ItemCard({ item }) {
  return (
    <Link
      to={`/items/${item.id}`}
      className="item-card"
    >
      <h2>{item.item_name}</h2>
      <p>{truncate(item.description)}</p>
      <p>Quantity: {item.quantity}</p>
    </Link>
  );
}
