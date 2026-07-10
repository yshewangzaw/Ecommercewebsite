import { useParams } from "react-router-dom";
import products from "../data/products";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useContext(CartContext);

  const product = products.find((product) => product.id === Number(id));

  if (!product) {
    return (
      <h1 className="text-center text-3xl font-bold mt-10">
        Product Not Found
      </h1>
    );
  }

  return (
    <section className="container mx-auto px-5 py-10">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Image Side */}

        <div className="flex justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="
              w-full
              max-w-md
              h-[350px]
              object-cover
              rounded-lg
              shadow
            "
          />
        </div>

        {/* Information Side */}

        <div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-gray-600 mb-3">Category: {product.category}</p>

          <p className="text-blue-600 text-2xl font-bold mb-5">
            {product.price} Birr
          </p>

          <p className="text-gray-600 mb-6 leading-relaxed">
            This is a high quality product. Shop with confidence and enjoy our
            best service.
          </p>

          <button
            onClick={() => addToCart(product)}
            className="
              bg-green-600 
              text-white 
              px-8 
              py-3 
              rounded-lg
              hover:bg-green-700
              transition
              w-full
              md:w-auto
            "
          >
            Add To Cart
          </button>
        </div>
      </div>
    </section>
  );
}
