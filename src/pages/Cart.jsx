import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  return (
    <div className="max-w-6xl mx-auto p-5">
      <h1 className="text-3xl font-bold mb-6">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty</p>
      ) : (
        <div>
          {cart.map((product) => (
            <div
              key={product.id}
              className="flex flex-col md:flex-row justify-between items-center border p-4 mb-4 rounded-lg"
            >
              <div>
                <h2 className="font-bold text-xl">{product.name}</h2>

                <p>{product.price} Birr</p>
              </div>

              <button
                onClick={() => removeFromCart(product.id)}
                className="bg-red-500 text-white px-4 py-2 rounded mt-3 md:mt-0"
              >
                Remove
              </button>
            </div>
          ))}

          <h2 className="text-2xl font-bold mt-5">Total: {total} Birr</h2>

          <button className="bg-blue-600 text-white px-6 py-3 rounded mt-5">
            <Link
              to="/checkout"
              className="bg-blue-600 text-white px-6 py-3 rounded mt-5 inline-block"
            >
              Checkout
            </Link>
          </button>
        </div>
      )}
    </div>
  );
}
