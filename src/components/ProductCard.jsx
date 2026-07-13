import { Link } from "react-router-dom";
import { useContext } from "react";
import { FaHeart, FaShoppingCart } from "react-icons/fa";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

export default function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const { addToWishlist } = useContext(WishlistContext);

  return (
    <div
      className="
      bg-white
      rounded-xl
      shadow-md
      overflow-hidden
      hover:shadow-xl
      transition
      duration-300
      "
    >
      {/* Product Image */}

      <Link to={`/products/${product.id}`}>
        <div className="relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="
            w-full
            h-64
            object-cover
            hover:scale-110
            transition
            duration-300
            "
          />

          {/* Category Badge */}

          <span
            className="
            absolute
            top-3
            left-3
            bg-yellow-500
            text-white
            px-3
            py-1
            rounded-full
            text-sm
            "
          >
            {product.category}
          </span>
        </div>
      </Link>

      {/* Product Information */}

      <div className="p-5">
        <h2
          className="
          text-xl
          font-bold
          "
        >
          {product.name}
        </h2>

        <p
          className="
          text-yellow-600
          font-bold
          text-lg
          mt-2
          "
        >
          {product.price} Birr
        </p>

        {/* Buttons */}

        <div
          className="
          flex
          gap-3
          mt-5
          "
        >
          {/* Add Cart */}

          <button
            onClick={() => addToCart(product)}
            className="
            flex-1
            bg-yellow-500
            text-white
            py-2
            rounded-lg
            flex
            items-center
            justify-center
            gap-2
            hover:bg-yellow-600
            transition
            "
          >
            <FaShoppingCart />
            Cart
          </button>

          {/* Wishlist */}

          <button
            onClick={() => addToWishlist(product)}
            className="
            border
            border-yellow-500
            px-4
            rounded-lg
            text-yellow-600
            hover:bg-yellow-100
            transition
            "
          >
            <FaHeart />
          </button>
        </div>
      </div>
    </div>
  );
}
