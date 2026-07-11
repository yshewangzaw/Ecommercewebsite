import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import ProductDetails from "./pages/ProductDetails";
import Checkout from "./pages/Checkout";
import { useContext } from "react";
import { CartContext } from "./context/CartContext";
import Success from "./pages/Success";
import MyOrders from "./pages/MyOrders";

function App() {
  const { message } = useContext(CartContext);
  return (
    <>
      {message && (
        <div className="fixed top-5 right-5 bg-green-600 text-white px-5 py-3 rounded-lg shadow">
          {message}
        </div>
      )}
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/products" element={<Products />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/login" element={<Login />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/MyOrders" element={<MyOrders />} />
      </Routes>
    </>
  );
}

export default App;
