import product from "../assets/product.jpeg";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center p-10">
      {/* Left Side */}
      <div>
        <h1 className="text-4xl md:text-5xl font-bold mb-5">
          Discover Amazing Products
        </h1>

        <p className="text-gray-600 mb-6">
          Shop the latest fashion, electronics, furniture, and much more at the
          best prices.
        </p>

        <Link
          to="/products"
          className="
            bg-blue-600
            text-white
            px-6
            py-3
            rounded-lg
            hover:bg-blue-700
            transition
          "
        >
          Shop Now
        </Link>
      </div>

      {/* Right Side */}
      <img src={product} alt="Product" className="w-[450px]" />
    </section>
  );
}
