import { Link } from "react-router-dom";
import { useCart } from "../CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <nav>
      <Link to="/">FreshMart</Link>
      <Link to="/cart">Cart ({count})</Link>
    </nav>
  );
}
