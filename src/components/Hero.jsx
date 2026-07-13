import product from "../assets/product.jpeg";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="
      bg-gradient-to-r
      from-yellow-50
      to-yellow-100
      py-16
      px-6
      "
    >
      <div
        className="
        max-w-7xl
        mx-auto
        grid
        md:grid-cols-2
        gap-10
        items-center
        "
      >
        {/* Left Side */}

        <div>
          <span
            className="
            inline-block
            bg-yellow-500
            text-white
            px-4
            py-1
            rounded-full
            text-sm
            font-semibold
            mb-4
            "
          >
            🔥 Best Deals of the Season
          </span>

          <h1
            className="
            text-4xl
            md:text-6xl
            font-extrabold
            text-gray-900
            leading-tight
            "
          >
            Discover Amazing Products
          </h1>

          <p
            className="
            text-gray-600
            text-lg
            mt-6
            mb-8
            "
          >
            Shop the latest electronics, fashion, furniture, beauty, sports,
            books, and much more—all at affordable prices.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to="/products"
              className="
              bg-yellow-500
              text-white
              px-8
              py-3
              rounded-lg
              font-semibold
              hover:bg-yellow-600
              transition
              "
            >
              Shop Now
            </Link>

            <Link
              to="/products"
              className="
              border-2
              border-yellow-500
              text-yellow-600
              px-8
              py-3
              rounded-lg
              font-semibold
              hover:bg-yellow-100
              transition
              "
            >
              Explore Products
            </Link>
          </div>
        </div>

        {/* Right Side */}

        <div className="flex justify-center">
          <img
            src={product}
            alt="Product"
            className="
            w-full
            max-w-md
            hover:scale-105
            transition
            duration-500
            "
          />
        </div>
      </div>
    </section>
  );
}
