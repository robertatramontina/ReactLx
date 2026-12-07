export default function ShoppingItem({ item, quantidade }) {
  return (
    <div className="c-card n-2 p-3 rounded d-flex flex-column align-items-center text-center h-100">
      <h5 className="fw-bold">{item}</h5>
      <h6>Quantidade: {quantidade}</h6>
    </div>
  );
}