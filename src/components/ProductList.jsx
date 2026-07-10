import ProductCard from "./ProductCard";
import phone from "../assets/product.jpeg";
import shoes from "../assets/shoes.jpeg";
import laptop from "../assets/laptop.jpeg";

export default function ProductList() {
  const products = [
    {
      id: 1,
      name: "laptop",
      price: 900,
      image: laptop,
    },

    {
      id: 2,
      name: "Phone",
      price: 500,
      image: phone,
    },

    {
      id: 3,
      name: "shoes",
      price: 120,
      image: shoes,
    },
  ];

  return (
    <section className="px-10 py-16">
      <h2 className="text-3xl font-bold text-center mb-10">
        Featured Products
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
