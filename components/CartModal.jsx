import React, { useContext } from "react";
import { CartContext } from "../store/context-api";

export default function CartModal() {
  const cartCtx = useContext(CartContext);
  const totalPrice = cartCtx.cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="fixed inset-0 backdrop-blur-md bg-black/30 flex justify-end z-50">
      <div className="w-96 bg-white h-full shadow-2xl p-6 flex flex-col animate-slide-in rounded-l-3xl">
        <button
          onClick={cartCtx.closeCart}
          className="self-end text-blue-500 font-bold text-lg hover:text-red-700 transition"
        >
          ✖
        </button>

        <h2 className="text-2xl font-extrabold mb-6 text-gray-800">
          Your Cart
        </h2>

        {cartCtx.cartItems.length === 0 ? (
          <p className="text-gray-500 text-center mt-10">No items in cart.</p>
        ) : (
          <div className="flex flex-col flex-grow">
            <ul className="space-y-4 flex-grow overflow-y-auto">
              {cartCtx.cartItems.map((item) => (
                <li
                  key={item.id}
                  className="flex justify-between items-center bg-gray-50 p-3 rounded-xl shadow-sm"
                >
                  <div className="flex flex-col">
                    <span className="font-semibold text-gray-700">
                      {item.name}
                    </span>
                    <span className="text-sm text-gray-500">
                      x{item.quantity}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">
                      ${item.price * item.quantity}
                    </span>
                    <button
                      onClick={() => cartCtx.removeFromCart(item.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                    >
                      -
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6">
              <div className="flex justify-between font-bold text-lg text-gray-800 mb-3">
                <span>Total:</span>
                <span>${totalPrice}</span>
              </div>
              <button
                className="w-full py-3 bg-gradient-to-r from-green-400 to-blue-500 text-white font-semibold rounded-xl hover:scale-105 transition transform shadow-md hover:shadow-xl"
                onClick={cartCtx.checkOut}
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
