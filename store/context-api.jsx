import { Children, createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [theme, setTheme] = useState("light");
  function toggleTheme() {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  }
  function addToCart(product) {
    setCartItems((prevState) => {
      const existing = prevState.find((item) => item.id === product.id);
      if (existing) {
        return prevState.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevState, { ...product, quantity: 1 }];
    });
  }
  function checkOut() {
    setCartItems([]);
    setIsCartOpen(false);
  }
  function removeFromCart(id) {
    setCartItems((prevState) => prevState.filter((item) => item.id !== id));
  }
  function openCart() {
    setIsCartOpen(true);
  }
  function closeCart() {
    setIsCartOpen(false);
  }

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        openCart,
        closeCart,
        isCartOpen,
        checkOut,
        theme,
        toggleTheme,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
