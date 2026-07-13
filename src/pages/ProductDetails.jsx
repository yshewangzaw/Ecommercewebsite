import { useParams, Link } from "react-router-dom";
import products from "../data/products";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetails() {
  const { id } = useParams();

  const product = products.find((p) => p.id === Number(id));

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addToCart } = useContext(CartContext);

  const { addToWishlist } = useContext(WishlistContext);

  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-3xl font-bold">Product Not Found</h2>

        <Link
          to="/products"
          className="
          inline-block
          mt-5
          bg-yellow-500
          text-white
          px-6
          py-3
          rounded-lg
          "
        >
          Back To Products
        </Link>
      </div>
    );
  }

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Product Main */}

        <div
          className="
          grid
          md:grid-cols-2
          gap-10
          bg-white
          rounded-xl
          shadow-lg
          p-6
          "
        >
          {/* Image */}

          <div>
            <img
              src={product.image}
              alt={product.name}
              className="
              w-full
              h-[450px]
              object-cover
              rounded-xl
              "
            />
          </div>

          {/* Details */}

          <div>
            <h1
              className="
              text-4xl
              font-bold
              "
            >
              {product.name}
            </h1>

            <p className="text-gray-500 mt-3">Category: {product.category}</p>

            <p
              className="
              text-3xl
              font-bold
              text-yellow-600
              mt-5
              "
            >
              {product.price} Birr
            </p>

            <p className="mt-5 text-gray-600 leading-relaxed">
              High quality {product.name}. Perfect choice for your daily needs.
              Shop with confidence from ShopEase.
            </p>

            <p className="mt-4 text-green-600 font-semibold">✓ In Stock</p>

            {/* Quantity */}

            <div
              className="
              flex
              items-center
              gap-5
              mt-8
              "
            >
              <button
                onClick={() => setQuantity(quantity > 1 ? quantity - 1 : 1)}
                className="
                bg-gray-200
                px-4
                py-2
                rounded-lg
                "
              >
                -
              </button>

              <span className="text-xl font-bold">{quantity}</span>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="
                bg-gray-200
                px-4
                py-2
                rounded-lg
                "
              >
                +
              </button>
            </div>

            {/* Buttons */}

            <div
              className="
              flex
              flex-col
              sm:flex-row
              gap-4
              mt-8
              "
            >
              <button
                onClick={() =>
                  addToCart({
                    ...product,
                    quantity,
                  })
                }
                className="
                flex-1
                bg-yellow-500
                text-white
                py-3
                rounded-lg
                font-semibold
                hover:bg-yellow-600
                transition
                "
              >
                🛒 Add To Cart
              </button>

              <button
                onClick={() => {
                  addToWishlist(product);
                  setAdded(true);
                }}
                className="
                flex-1
                border-2
                border-yellow-500
                text-yellow-600
                py-3
                rounded-lg
                font-semibold
                hover:bg-yellow-50
                "
              >
                {added ? "✓ Added" : "♡ Wishlist"}
              </button>
            </div>
          </div>
        </div>

        {/* Related Products */}

        <div className="mt-16">
          <h2
            className="
            text-3xl
            font-bold
            mb-8
            "
          >
            Related Products
          </h2>

          <div
            className="
            grid
            grid-cols-1
            sm:grid-cols-2
            md:grid-cols-3
            gap-6
            "
          >
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
