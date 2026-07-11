import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="max-w-xl mx-auto text-center py-20">
      <h1 className="text-4xl font-bold text-green-600">Order Successful 🎉</h1>

      <p className="text-gray-600 mt-5">
        Thank you for your purchase. Your order has been received.
      </p>

      <Link
        to="/products"
        className="
          inline-block
          mt-8
          bg-blue-600
          text-white
          px-6
          py-3
          rounded-lg
        "
      >
        Continue Shopping
      </Link>
    </div>
  );
}
