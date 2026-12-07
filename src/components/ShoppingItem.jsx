export default function ShoppingItem({ item, quantity }) {
  return (
    <li>
      <strong>{item}</strong> - {quantity}
    </li>
  );
}
