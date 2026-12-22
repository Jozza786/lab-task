import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../CartContext";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const { dispatch } = useCart();

  // runs once when the page opens
  useEffect(() => {
    fetch("https://dummyjson.com/products/category/groceries?limit=8")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load products");
        return res.json();
      })
      .then((data) => setProducts(data.products))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;

  // lower case both sides so search ignores case
  const shown = products.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input placeholder="Search products" value={search}
        onChange={(e) => setSearch(e.target.value)} />
      <div className="grid">
        {shown.map((p) => (
          <ProductCard key={p.id} id={p.id} image={p.thumbnail} title={p.title}
            price={p.price} onAdd={() => dispatch({ type: "add", product: p })} />
        ))}
      </div>
      {shown.length === 0 && <p>No products match your search.</p>}
    </>
  );
}
