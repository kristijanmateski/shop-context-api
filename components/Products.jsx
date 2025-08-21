import React, { useContext } from "react";
import dummy_products from "../data.js";
import { CartContext } from "../store/context-api";

export default function Products() {
  const cartCtx = useContext(CartContext);

  return (
    <div className="mt-10 px-6">
      <h2
        className={`text-4xl font-extrabold text-center mb-10 drop-shadow-md transition-colors duration-300
        ${cartCtx.theme === "light" ? "text-gray-800" : "text-gray-100"}`}
      >
        Our Products
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {dummy_products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-3xl shadow-lg p-6 flex flex-col items-center text-center hover:shadow-2xl hover:scale-105 transition-transform"
          >
            <div className="w-32 h-32 mb-4 bg-gray-100 rounded-xl flex items-center justify-center">
              <span className="text-gray-400 text-xl">🖼️</span>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">
              {product.name}
            </h3>
            <p className="text-gray-600 mb-4 text-lg font-medium">
              ${product.price}
            </p>
            <button
              onClick={() => cartCtx.addToCart(product)}
              className="px-6 py-2 w-full bg-gradient-to-r from-green-400 to-blue-500 text-white rounded-xl font-semibold hover:scale-105 transition-transform shadow-md hover:shadow-xl"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
