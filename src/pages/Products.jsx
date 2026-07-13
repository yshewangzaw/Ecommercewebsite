import { useSearchParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useState } from "react";
import SearchBar from "../components/SearchBar";
import Sort from "../components/Sort";
import Loader from "../components/Loader";

export default function Products() {
  const [search, setSearch] = useState("");

  const [searchParams] = useSearchParams();

  const [sort, setSort] = useState("");

  const [loading, setLoading] = useState(false);

  if (loading) {
    return <Loader />;
  }

  const category = searchParams.get("category");

  const filteredProducts = products.filter((product) => {
    const matchCategory = category ? product.category === category : true;

    const matchSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchCategory && matchSearch;
  });

  let finalProducts = [...filteredProducts];

  if (sort === "low") {
    finalProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    finalProducts.sort((a, b) => b.price - a.price);
  }

  if (sort === "new") {
    finalProducts.sort((a, b) => b.id - a.id);
  }

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <h1
          className="
          text-4xl
          font-bold
          text-yellow-600
          mb-8
          "
        >
          {category ? `${category} Products` : "All Products"}
        </h1>

        {/* Search and Sort */}

        <div
          className="
          flex
          flex-col
          md:flex-row
          gap-4
          justify-between
          items-center
          mb-8
          "
        >
          <div className="w-full md:w-96">
            <SearchBar search={search} setSearch={setSearch} />
          </div>

          <div className="w-full md:w-64">
            <Sort sort={sort} setSort={setSort} />
          </div>
        </div>

        {/* Products */}

        {finalProducts.length === 0 ? (
          <div
            className="
              text-center
              py-20
              bg-white
              rounded-xl
              shadow
              "
          >
            <h2 className="text-2xl font-bold">No Products Found</h2>

            <p className="text-gray-500 mt-3">Try another search or category</p>
          </div>
        ) : (
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-6
              "
          >
            {finalProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
