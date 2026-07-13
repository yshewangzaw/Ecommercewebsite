import { Link } from "react-router-dom";
import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

export default function WishlistItem({ product }) {
  const { removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div
      className="
      bg-white
      rounded-xl
      shadow-md
      overflow-hidden
      hover:shadow-xl
      transition
      "
    >
      {/* Clickable Product */}

      <Link to={`/products/${product.id}`}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-60 object-cover"
        />

        <div className="p-4">
          <h2 className="text-xl font-bold">{product.name}</h2>

          <p className="text-yellow-600 font-semibold mt-2">
            {product.price} Birr
          </p>
        </div>
      </Link>

      {/* Buttons */}

      <div className="p-4 pt-0 flex gap-3">
        <button
          onClick={() => addToCart(product)}
          className="
          flex-1
          bg-yellow-500
          text-white
          py-2
          rounded-lg
          hover:bg-yellow-600
          transition
          "
        >
          Add to Cart
        </button>

        <button
          onClick={() => removeFromWishlist(product.id)}
          className="
          bg-red-500
          text-white
          px-4
          rounded-lg
          hover:bg-red-600
          transition
          "
        >
          ✕
        </button>
      </div>
    </div>
  );
}
