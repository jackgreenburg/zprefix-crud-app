import ItemCard from './ItemCard';

export default function ItemList({ items, emptyMessage = 'No items yet.' }) {
  if (items.length === 0) return <p>{emptyMessage}</p>;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '1rem',
        textAlign: 'left',
      }}
    >
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}
