import ItemCard from './ItemCard';

export default function ItemList({ items, emptyMessage = 'No items yet.' }) {
  if (items.length === 0) return <p>{emptyMessage}</p>;

  return (
    <div className="item-list">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
