import { createContext, useContext, useReducer } from "react";

const CartContext = createContext();

// reducer: takes the old cart and an action, returns the new cart
function cartReducer(cart, action) {
  switch (action.type) {
    case "add": {
      const found = cart.find((item) => item.id === action.product.id);
      if (found) {
        // same product: increase quantity
        return cart.map((item) =>
          item.id === found.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...cart, { ...action.product, qty: 1 }];
    }
    case "remove":
      return cart.filter((item) => item.id !== action.id);
    case "clear":
      return [];
    default:
      return cart;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, []);
  return <CartContext.Provider value={{ cart, dispatch }}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
