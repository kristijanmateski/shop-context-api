import React, { useContext } from "react";
import { CartContext } from "../store/context-api";

export default function Header() {
  const cartCtx = useContext(CartContext);
  const totalQuantity = cartCtx.cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="p-6 flex justify-between items-center bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
      <h1 className="text-3xl font-extrabold tracking-wide drop-shadow-md ml-4">
        My Shop 🛍️
      </h1>

      <div className="flex items-center gap-4">
        <button
          onClick={cartCtx.toggleTheme}
          className="px-3 py-1 rounded-full border border-white hover:bg-white hover:text-blue-700 transition"
        >
          {cartCtx.theme === "light" ? "🌙" : "☀️"}
        </button>

        <button
          className="relative px-5 py-2 bg-gradient-to-r from-blue-400 to-cyan-600 rounded-xl hover:scale-105 transition-transform shadow-md hover:shadow-xl"
          onClick={cartCtx.openCart}
        >
          🛒 Cart
          {totalQuantity > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full px-2 text-sm shadow-md">
              {totalQuantity}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
