import furniture from "../assets/furniture.jpeg";
import electronics from "../assets/electronics.jpeg";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Electronics",
    image: electronics,
  },
  {
    name: "Furniture",
    image: furniture,
  },
];

export default function Category() {
  return (
    <section className="max-w-6xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold mb-6">Shop By Category</h2>

      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          gap-6
        "
      >
        {categories.map((category) => (
          <Link
            key={category.name}
            to={`/products?category=${category.name}`}
            className="
              rounded-lg
              overflow-hidden
              shadow
              cursor-pointer
              hover:scale-105
              transition
              block
            "
          >
            <img
              src={category.image}
              alt={category.name}
              className="
                w-full
                h-48
                object-cover
              "
            />

            <h3
              className="
                text-xl
                font-bold
                p-4
                text-center
              "
            >
              {category.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}
