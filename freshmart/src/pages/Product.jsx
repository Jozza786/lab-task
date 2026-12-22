import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../CartContext";

export default function Product() {
  const { id } = useParams(); // id from the URL
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");
  const { dispatch } = useCart();

  useEffect(() => {
    setProduct(null);
    setError("");
    fetch(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then(setProduct)
      .catch((err) => setError(err.message));
  }, [id]); // load again if id changes

  if (error) return <p className="error">{error}</p>;
  if (!product) return <p>Loading...</p>;

  return (
    <div className="card details">
      <img src={product.thumbnail} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>${product.price}</p>
      <button onClick={() => dispatch({ type: "add", product })}>Add to cart</button>
      <Link to="/">Back to products</Link>
    </div>
  );
}
