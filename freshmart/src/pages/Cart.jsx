import { useState } from "react";
import { useCart } from "../CartContext";

export default function Cart() {
  const { cart, dispatch } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [placed, setPlaced] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!name.trim()) found.name = "Name is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) found.email = "Enter a valid email";
    setErrors(found);

    if (Object.keys(found).length === 0) {
      dispatch({ type: "clear" });
      setPlaced(true);
      setName("");
      setEmail("");
    }
  }

  if (cart.length === 0) {
    return placed ? <p className="success">Order placed</p> : <p>Your cart is empty.</p>;
  }

  return (
    <>
      <h2>Your cart</h2>
      {cart.map((item) => (
        <div className="row" key={item.id}>
          <span>{item.title}</span>
          <span>${item.price} x {item.qty} = ${(item.price * item.qty).toFixed(2)}</span>
          <button onClick={() => dispatch({ type: "remove", id: item.id })}>Remove</button>
        </div>
      ))}
      <h3>Total: ${total.toFixed(2)}</h3>

      <form onSubmit={handleSubmit} noValidate>
        <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
        {errors.name && <p className="error">{errors.name}</p>}
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {errors.email && <p className="error">{errors.email}</p>}
        <button type="submit">Place order</button>
      </form>
    </>
  );
}
