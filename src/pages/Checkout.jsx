import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Customer Form */}

        <div className="border rounded-lg p-5">
          <h2 className="text-xl font-bold mb-5">Customer Information</h2>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="
    w-full
    border
    rounded-lg
    px-4
    py-3
    mb-4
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
              rounded-lg
              px-4
              py-3
              mb-4
            "
          />

          <textarea
            placeholder="Address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="
    w-full
    border
    rounded-lg
    px-4
    py-3
  "
          />
          <button
            onClick={handleOrder}
            className="
    mt-5
    bg-green-600
    text-white
    px-8
    py-3
    rounded-lg
    hover:bg-green-700
  "
          >
            place order
          </button>
        </div>

        {/* Order Summary */}

        <div className="border rounded-lg p-5">
          <h2 className="text-xl font-bold mb-5">Order Summary</h2>

          <div>
            {cart.map((product) => (
              <div key={product.id} className="border-b py-3">
                <h3 className="font-bold">{product.name}</h3>

                <p>
                  {product.price} Birr × {product.quantity}
                </p>

                <p className="text-blue-600">
                  Subtotal: {product.price * product.quantity} Birr
                </p>
              </div>
            ))}

            <h2 className="text-2xl font-bold mt-5">Total: {total} Birr</h2>
          </div>
        </div>
      </div>
    </div>
  );
}
