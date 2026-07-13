export default function Features() {
  return (
    <section className="py-12 px-6">
      <div
        className="
        max-w-6xl
        mx-auto
        grid
        grid-cols-1
        md:grid-cols-3
        gap-6
        "
      >
        {/* Feature 1 */}

        <div
          className="
          bg-white
          shadow-md
          rounded-xl
          p-6
          text-center
          hover:shadow-xl
          transition
          "
        >
          <div className="text-4xl mb-3">🚚</div>

          <h2 className="text-xl font-bold">Fast Delivery</h2>

          <p className="text-gray-600 mt-2">
            We deliver your products quickly and safely.
          </p>
        </div>

        {/* Feature 2 */}

        <div
          className="
          bg-white
          shadow-md
          rounded-xl
          p-6
          text-center
          hover:shadow-xl
          transition
          "
        >
          <div className="text-4xl mb-3">🔒</div>

          <h2 className="text-xl font-bold">Secure Payment</h2>

          <p className="text-gray-600 mt-2">
            Your payments are safe and protected.
          </p>
        </div>

        {/* Feature 3 */}

        <div
          className="
          bg-white
          shadow-md
          rounded-xl
          p-6
          text-center
          hover:shadow-xl
          transition
          "
        >
          <div className="text-4xl mb-3">↩️</div>

          <h2 className="text-xl font-bold">Easy Returns</h2>

          <p className="text-gray-600 mt-2">
            Simple return policy for your satisfaction.
          </p>
        </div>
      </div>
    </section>
  );
}
