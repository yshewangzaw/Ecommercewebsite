import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useContext(CartContext);
  return (
    <nav className="flex justify-between items-center p-5 shadow">
      <h1 className="text-2xl font-bold">ShopEase</h1>

      <ul className="flex gap-6">
        <li className="cursor-pointer hover:text-blue-600 transition">
          <Link to="/">Home</Link>
        </li>

        <li className="cursor-pointer hover:text-blue-600 transition">
          <Link to="/products">Products</Link>
        </li>
        <li className="cursor-pointer hover:text-blue-600 transition">
          <Link to="/MyOrders">My Orders</Link>
        </li>

        <li className="cursor-pointer hover:text-blue-600 transition">
          <Link to="/about">About</Link>
        </li>

        <li className="cursor-pointer hover:text-blue-600 transition">
          <Link to="/contact">Contact</Link>
        </li>
      </ul>

      <div className="flex gap-3">
        <button className="border px-4 py-2 rounded">Login</button>

        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          <Link to="/cart">Cart ({cart.length})</Link>
        </button>
      </div>
    </nav>
  );
}
