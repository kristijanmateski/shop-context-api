import { useContext } from "react";
import "./App.css";
import Header from "./components/Header";
import Products from "./components/Products";
import CartModal from "./components/CartModal";
import { CartContext } from "./store/context-api";
function App() {
  const cartCtx = useContext(CartContext);
  return (
    <>
      <Header></Header>
      <Products></Products>
      {cartCtx.isCartOpen && <CartModal></CartModal>}
    </>
  );
}

export default App;
