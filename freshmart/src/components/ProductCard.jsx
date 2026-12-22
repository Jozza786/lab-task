import { Link } from "react-router-dom";

// reusable card: everything comes from props
export default function ProductCard({ id, image, title, price, onAdd }) {
  return (
    <div className="card">
      <Link to={`/product/${id}`}>
        <img src={image} alt={title} />
        <h3>{title}</h3>
      </Link>
      <p>${price}</p>
      <button onClick={onAdd}>Add to cart</button>
    </div>
  );
}
