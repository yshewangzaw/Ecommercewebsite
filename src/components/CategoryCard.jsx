import { Link } from "react-router-dom";
import categories from "../data/categories";

export default function CategoryCard() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <h2
          className="
          text-3xl
          font-bold
          text-center
          mb-8
          text-gray-800
          "
        >
          Shop By Category
        </h2>

        <div
          className="
          grid
          grid-cols-2
          sm:grid-cols-3
          md:grid-cols-4
          gap-6
          "
        >
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/products?category=${encodeURIComponent(category.name)}`}
            >
              <div
                className="
                  bg-white
                  rounded-xl
                  shadow-md
                  overflow-hidden
                  hover:shadow-xl
                  transition
                  duration-300
                  group
                  "
              >
                {/* Image */}

                <div
                  className="
                    overflow-hidden
                    "
                >
                  <img
                    src={category.image}
                    alt={category.name}
                    className="
                      w-full
                      h-40
                      sm:h-48
                      object-cover
                      group-hover:scale-110
                      transition
                      duration-500
                      "
                  />
                </div>

                {/* Category Name */}

                <div
                  className="
                    p-4
                    text-center
                    "
                >
                  <h2
                    className="
                      text-lg
                      font-bold
                      text-gray-800
                      group-hover:text-yellow-600
                      transition
                      "
                  >
                    {category.name}
                  </h2>

                  <p
                    className="
                      text-sm
                      text-gray-500
                      mt-2
                      "
                  >
                    Explore Products
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
