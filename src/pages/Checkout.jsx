import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";

export default function Checkout() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const { cart, clearCart } = useContext(CartContext);
  const { addOrder } = useContext(OrderContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, product) => sum + product.price * product.quantity,
    0,
  );

  function handleOrder() {
    if (name.trim() === "") {
      alert("Please enter your name");
      return;
    }

    if (phone.trim() === "") {
      alert("Please enter your phone number");
      return;
    }

    if (address.trim() === "") {
      alert("Please enter your address");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const order = {
      id: Date.now(),
      customer: {
        name,
        phone,
        address,
      },
      products: cart,
      total,
      status: "Pending",
      date: new Date().toLocaleDateString(),
    };

    addOrder(order);
    clearCart();

    navigate("/success");
  }

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-yellow-600 mb-10">
          Checkout
        </h1>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Customer Form */}

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Customer Information</h2>

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="
              w-full
              border
              border-gray-300
              rounded-lg
              px-4
              py-3
              mb-5
              focus:outline-none
              focus:ring-2
              focus:ring-yellow-400
              "
            />

            <input
              type="text"
              placeholder="Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="
              w-full
              border
              border-gray-300
              rounded-lg
              px-4
              py-3
              mb-5
              focus:outline-none
              focus:ring-2
              focus:ring-yellow-400
              "
            />

            <textarea
              rows="5"
              placeholder="Delivery Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="
              w-full
              border
              border-gray-300
              rounded-lg
              px-4
              py-3
              focus:outline-none
              focus:ring-2
              focus:ring-yellow-400
              "
            />

            <button
              onClick={handleOrder}
              disabled={cart.length === 0}
              className="
              w-full
              mt-6
              bg-yellow-500
              text-white
              font-semibold
              py-3
              rounded-lg
              hover:bg-yellow-600
              transition
              disabled:bg-gray-300
              disabled:cursor-not-allowed
              "
            >
              Place Order
            </button>
          </div>

          {/* Order Summary */}

          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-5">
              {cart.map((product) => (
                <div
                  key={product.id}
                  className="
                  flex
                  justify-between
                  items-center
                  border-b
                  pb-4
                  "
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="
                      w-20
                      h-20
                      rounded-lg
                      object-cover
                      "
                    />

                    <div>
                      <h3 className="font-bold">{product.name}</h3>

                      <p className="text-gray-500">
                        {product.quantity} × {product.price} Birr
                      </p>
                    </div>
                  </div>

                  <p className="font-bold text-yellow-600">
                    {product.price * product.quantity} Birr
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t mt-8 pt-6 flex justify-between">
              <h2 className="text-2xl font-bold">Total</h2>

              <h2 className="text-2xl font-bold text-yellow-600">
                {total} Birr
              </h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
