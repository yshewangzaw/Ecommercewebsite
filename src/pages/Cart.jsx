import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
export default function Cart() {
  const { cart, removeFromCart, increaseQuantity, deleteFromCart } =
    useContext(CartContext);

  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );
  console.log(cart);
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-600 text-lg">Your cart is empty</p>

          <Link
            to="/products"
            className="inline-block mt-5 bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div>
          {cart.map((product) => (
            <div
              key={product.id}
              className="
              flex 
              flex-col 
              md:flex-row 
              gap-6
              justify-between 
              items-center
              border
              rounded-xl
              p-5
              mb-5
              shadow-sm
            "
            >
              {/* Product Information */}

              <div className="flex items-center gap-5">
                <img
                  src={product.image}
                  alt={product.name}
                  className="
                  w-28
                  h-28
                  object-cover
                  rounded-lg
                "
                />

                <div>
                  <h2 className="text-xl font-bold">{product.name}</h2>

                  <p className="text-gray-600">Price: {product.price} Birr</p>

                  {/* Quantity Control */}

                  <div className="flex items-center gap-3 mt-3">
                    <button
                      onClick={() => removeFromCart(product.id)}
                      className="
                      bg-gray-200
                      px-3
                      py-1
                      rounded
                      hover:bg-gray-300
                    "
                    >
                      -
                    </button>

                    <span className="font-bold">{product.quantity}</span>

                    <button
                      onClick={() => increaseQuantity(product.id)}
                      className="
                      bg-gray-200
                      px-3
                      py-1
                      rounded
                      hover:bg-gray-300
                    "
                    >
                      +
                    </button>
                  </div>

                  <p className="mt-3 font-semibold text-blue-600">
                    Subtotal: {product.price * product.quantity} Birr
                  </p>
                </div>
              </div>

              {/* Remove Button */}

              <button
                onClick={() => deleteFromCart(product.id)}
                className="
                bg-red-500
                text-white
                px-5
                py-2
                rounded-lg
                hover:bg-red-600
              "
              >
                Remove
              </button>
            </div>
          ))}

          {/* Cart Summary */}

          <div className="border-t pt-5 mt-8">
            <h2 className="text-2xl font-bold">Total: {total} Birr</h2>

            <Link
              to="/checkout"
              className="
              inline-block
              mt-5
              bg-blue-600
              text-white
              px-8
              py-3
              rounded-lg
              hover:bg-blue-700
            "
            >
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
