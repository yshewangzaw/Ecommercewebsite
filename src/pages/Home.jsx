import Hero from "../components/Hero";
import Categories from "../components/CategoryCard";
import ProductList from "../components/ProductList";
import Features from "../components/Features";
export default function Home() {
  return (
    <div>
      <Hero />
      <Features />
      <Categories />
      <ProductList />
    </div>
  );
}
