import product from "../assets/product.jpeg";

export default function Hero() {
  return (
    <section className="flex items-center justify-between px-10 py-20">
      {/* Left Side */}
      <div className="max-w-lg">
        <h1 className="text-5xl font-bold mb-6">Discover Amazing Products</h1>

        <p className="text-gray-600 mb-6">
          Shop the latest fashion, electronics, furniture, and much more at the
          best prices.
        </p>

        <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">
          Shop Now
        </button>
      </div>

      {/* Right Side */}
      <img src={product} alt="Product" className="w-[450px]" />
    </section>
  );
}
