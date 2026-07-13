import ProductCard from "./ProductCard";
import products from "../data/products";

export default function ProductList() {
  const featuredProducts = products.slice(0, 6);

  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h2
            className="
            text-3xl
            font-bold
            text-gray-800
            "
          >
            Featured Products
          </h2>

          <a
            href="/products"
            className="
            text-yellow-600
            font-semibold
            hover:text-yellow-700
            "
          >
            View All →
          </a>
        </div>

        <div
          className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-6
          "
        >
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
