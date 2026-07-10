import { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Checkout() {
  const { cart } = useContext(CartContext);

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });

  const total = cart.reduce((sum, product) => sum + product.price, 0);

  function handleChange(e) {
    setCustomer({
      ...customer,
      [e.target.name]: e.target.value,
    });
  }

  function placeOrder() {
    console.log(customer);
    console.log(cart);

    alert("Order placed successfully");
  }

  return (
    <div className="max-w-4xl mx-auto p-5">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Customer Form */}

        <div className="space-y-4">
          <input
            name="name"
            placeholder="Full Name"
            value={customer.name}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <input
            name="email"
            placeholder="Email"
            value={customer.email}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <input
            name="phone"
            placeholder="Phone"
            value={customer.phone}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />

          <textarea
            name="address"
            placeholder="Address"
            value={customer.address}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          />
        </div>

        {/* Order Summary */}

        <div className="border p-5 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Order Summary</h2>

          {cart.map((product) => (
            <div key={product.id} className="flex justify-between mb-3">
              <span>{product.name}</span>

              <span>{product.price} Birr</span>
            </div>
          ))}

          <hr className="my-4" />

          <h2 className="text-xl font-bold">Total: {total} Birr</h2>

          <button
            onClick={placeOrder}
            className="bg-green-600 text-white px-6 py-3 rounded mt-5 w-full"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
