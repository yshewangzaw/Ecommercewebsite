import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useSearchParams } from "react-router-dom";

export default function Products() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");
  const filteredProducts = category
    ? products.filter((product) => product.category === category)
    : products;
  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
