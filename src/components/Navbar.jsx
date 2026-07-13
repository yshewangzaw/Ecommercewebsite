import { Link } from "react-router-dom";
import { useContext, useState } from "react";

import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

import {
  FaShoppingCart,
  FaHeart,
  FaBars,
  FaTimes,
  FaUser,
} from "react-icons/fa";

export default function Navbar() {
  const { cart } = useContext(CartContext);

  const { user, logout } = useContext(AuthContext);

  const [open, setOpen] = useState(false);

  return (
    <nav
      className="
      bg-white
      shadow-md
      px-6
      py-4
      flex
      justify-between
      items-center
      relative
      "
    >
      {/* Logo */}

      <Link
        to="/"
        className="
        text-2xl
        font-bold
        text-yellow-600
        "
      >
        ShopEase
      </Link>

      {/* Desktop Menu */}

      <ul
        className="
        hidden
        md:flex
        items-center
        gap-6
        "
      >
        <li>
          <Link to="/" className="hover:text-yellow-600 transition">
            Home
          </Link>
        </li>

        <li>
          <Link to="/products" className="hover:text-yellow-600 transition">
            Products
          </Link>
        </li>

        <li>
          <Link to="/MyOrders" className="hover:text-yellow-600 transition">
            My Orders
          </Link>
        </li>

        <li>
          <Link to="/about" className="hover:text-yellow-600 transition">
            About
          </Link>
        </li>

        <li>
          <Link to="/contact" className="hover:text-yellow-600 transition">
            Contact
          </Link>
        </li>

        <li>
          <Link
            to="/wishlist"
            className="
            flex
            items-center
            gap-1
            hover:text-yellow-600
            transition
            "
          >
            <FaHeart />
            Wishlist
          </Link>
        </li>
      </ul>

      {/* Right Side Desktop */}

      <div
        className="
        hidden
        md:flex
        items-center
        gap-3
        "
      >
        {user ? (
          <>
            <span
              className="
                flex
                items-center
                gap-2
                font-semibold
                "
            >
              <FaUser />
              Hi, {user.name}
            </span>

            <button
              onClick={logout}
              className="
                border
                border-yellow-500
                px-4
                py-2
                rounded-lg
                hover:bg-yellow-100
                transition
                "
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="
                border
                border-yellow-500
                px-4
                py-2
                rounded-lg
                hover:bg-yellow-100
                transition
                "
            >
              Login
            </Link>

            <Link
              to="/register"
              className="
                bg-yellow-500
                text-white
                px-4
                py-2
                rounded-lg
                hover:bg-yellow-600
                transition
                "
            >
              Register
            </Link>
          </>
        )}

        {/* Cart */}

        <Link
          to="/cart"
          className="
          relative
          bg-yellow-500
          text-white
          px-4
          py-2
          rounded-lg
          flex
          items-center
          gap-2
          hover:bg-yellow-600
          transition
          "
        >
          <FaShoppingCart />
          Cart
          {cart.length > 0 && (
            <span
              className="
                absolute
                -top-2
                -right-2
                bg-red-500
                text-white
                text-xs
                w-5
                h-5
                rounded-full
                flex
                items-center
                justify-center
                "
            >
              {cart.length}
            </span>
          )}
        </Link>
      </div>

      {/* Mobile Menu Button */}

      <button
        className="
        md:hidden
        text-2xl
        text-yellow-600
        "
        onClick={() => setOpen(!open)}
      >
        {open ? <FaTimes /> : <FaBars />}
      </button>

      {/* Mobile Menu */}

      {open && (
        <div
          className="
            absolute
            top-full
            left-0
            w-full
            bg-white
            shadow-lg
            p-6
            md:hidden
            "
        >
          <ul
            className="
              flex
              flex-col
              gap-5
              "
          >
            <li>
              <Link to="/" onClick={() => setOpen(false)}>
                Home
              </Link>
            </li>

            <li>
              <Link to="/products" onClick={() => setOpen(false)}>
                Products
              </Link>
            </li>

            <li>
              <Link to="/wishlist" onClick={() => setOpen(false)}>
                ❤️ Wishlist
              </Link>
            </li>

            <li>
              <Link to="/cart" onClick={() => setOpen(false)}>
                🛒 Cart ({cart.length})
              </Link>
            </li>

            {user ? (
              <button
                onClick={logout}
                className="
                    text-left
                    "
              >
                Logout
              </button>
            ) : (
              <>
                <Link to="/login">Login</Link>

                <Link to="/register">Register</Link>
              </>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
}
