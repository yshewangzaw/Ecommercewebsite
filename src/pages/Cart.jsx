import { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart, increaseQuantity, deleteFromCart } =
    useContext(CartContext);

  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-600 mb-10">
          🛒 Shopping Cart
        </h1>

        {cart.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-7xl mb-5">🛒</div>

            <h2 className="text-3xl font-bold mb-3">Your Cart is Empty</h2>

            <p className="text-gray-500 mb-8">
              Looks like you haven't added any products yet.
            </p>

            <Link
              to="/products"
              className="
              inline-block
              bg-yellow-500
              text-white
              px-8
              py-3
              rounded-lg
              hover:bg-yellow-600
              transition
              "
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}

            <div className="lg:col-span-2 space-y-6">
              {cart.map((product) => (
                <div
                  key={product.id}
                  className="
                  bg-white
                  rounded-xl
                  shadow-md
                  p-6
                  flex
                  flex-col
                  md:flex-row
                  justify-between
                  items-center
                  gap-6
                  "
                >
                  <div className="flex items-center gap-5">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="
                      w-28
                      h-28
                      object-cover
                      rounded-xl
                      "
                    />

                    <div>
                      <h2 className="text-2xl font-bold">{product.name}</h2>

                      <p className="text-gray-500 mt-1">{product.price} Birr</p>

                      <div className="flex items-center gap-3 mt-4">
                        <button
                          onClick={() => removeFromCart(product.id)}
                          className="
                          w-10
                          h-10
                          rounded-full
                          bg-gray-200
                          hover:bg-yellow-400
                          transition
                          "
                        >
                          −
                        </button>

                        <span className="text-xl font-bold">
                          {product.quantity}
                        </span>

                        <button
                          onClick={() => increaseQuantity(product.id)}
                          className="
                          w-10
                          h-10
                          rounded-full
                          bg-gray-200
                          hover:bg-yellow-400
                          transition
                          "
                        >
                          +
                        </button>
                      </div>

                      <p className="mt-4 font-bold text-yellow-600">
                        Subtotal: {product.price * product.quantity} Birr
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => deleteFromCart(product.id)}
                    className="
                    bg-red-500
                    text-white
                    px-5
                    py-3
                    rounded-lg
                    hover:bg-red-600
                    transition
                    "
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            {/* Order Summary */}

            <div>
              <div
                className="
                bg-white
                rounded-xl
                shadow-lg
                p-6
                sticky
                top-24
                "
              >
                <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

                <div className="flex justify-between mb-4">
                  <span>Items</span>

                  <span>{cart.length}</span>
                </div>

                <div className="flex justify-between mb-6">
                  <span>Total</span>

                  <span className="text-2xl font-bold text-yellow-600">
                    {total} Birr
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className="
                  block
                  w-full
                  text-center
                  bg-yellow-500
                  text-white
                  py-3
                  rounded-lg
                  font-semibold
                  hover:bg-yellow-600
                  transition
                  "
                >
                  Proceed to Checkout
                </Link>

                <Link
                  to="/products"
                  className="
                  block
                  text-center
                  mt-4
                  text-yellow-600
                  hover:underline
                  "
                >
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
