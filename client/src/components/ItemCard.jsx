import { Link } from 'react-router-dom';

function truncate(text, max = 100) {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max)}...` : text;
}

// Point the gradient from the mouse toward the card's center
function setAngle(e) {
  const rect = e.currentTarget.getBoundingClientRect();
  const dx = rect.left + rect.width / 2 - e.clientX;
  const dy = rect.top + rect.height / 2 - e.clientY;
  e.currentTarget.style.setProperty('--angle', `${Math.atan2(dx, -dy)}rad`);
}

export default function ItemCard({ item }) {
  return (
    <Link
      to={`/items/${item.id}`}
      className="item-card"
      onMouseEnter={setAngle}
      onMouseLeave={setAngle}
    >
      <h2>{item.item_name}</h2>
      <p>{truncate(item.description)}</p>
      <p>Quantity: {item.quantity}</p>
    </Link>
  );
}
