import Hero from "../components/Hero";
import Categories from "../components/CategoryCard";
import ProductList from "../components/ProductList";
export default function Home() {
  return (
    <div>
      <Hero />
      <Categories />
      <ProductList />
    </div>
  );
}
