import { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import WishlistItem from "../components/WishlistItem";
import { Link } from "react-router-dom";

export default function Wishlist() {
  const { wishlist } = useContext(WishlistContext);

  return (
    <section className="bg-gray-50 min-h-screen py-10 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-yellow-600 mb-10">
          ❤️ My Wishlist
        </h1>

        {wishlist.length === 0 ? (
          <div className="bg-white rounded-xl shadow-lg p-12 text-center">
            <div className="text-7xl mb-5">❤️</div>

            <h2 className="text-3xl font-bold mb-3">Your Wishlist is Empty</h2>

            <p className="text-gray-500 mb-8">
              Save your favorite products here and buy them later.
            </p>

            <Link
              to="/products"
              className="
              inline-block
              bg-yellow-500
              text-white
              px-8
              py-3
              rounded-lg
              hover:bg-yellow-600
              transition
              "
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <p className="text-gray-600 mb-6">
              {wishlist.length} item{wishlist.length > 1 ? "s" : ""} in your
              wishlist
            </p>

            <div
              className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              xl:grid-cols-4
              gap-6
              "
            >
              {wishlist.map((product) => (
                <WishlistItem key={product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
