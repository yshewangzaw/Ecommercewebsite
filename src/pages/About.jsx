export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold text-center text-yellow-600 mb-8">
        About ShopEase
      </h1>

      <p className="text-gray-600 text-lg text-center leading-8 max-w-3xl mx-auto">
        ShopEase is your trusted online shopping destination. We provide
        high-quality products including electronics, fashion, furniture, beauty
        products, books, sports equipment, baby items, and much more.
      </p>

      <div className="grid md:grid-cols-3 gap-6 mt-14">
        <div className="bg-white shadow rounded-xl p-6 text-center">
          <div className="text-5xl mb-3">🛍️</div>
          <h2 className="font-bold text-xl mb-2">Quality Products</h2>
          <p className="text-gray-600">
            Carefully selected products from trusted suppliers.
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <div className="text-5xl mb-3">🚚</div>
          <h2 className="font-bold text-xl mb-2">Fast Delivery</h2>
          <p className="text-gray-600">
            Quick and reliable delivery to your doorstep.
          </p>
        </div>

        <div className="bg-white shadow rounded-xl p-6 text-center">
          <div className="text-5xl mb-3">❤️</div>
          <h2 className="font-bold text-xl mb-2">Customer First</h2>
          <p className="text-gray-600">
            Your satisfaction is our highest priority.
          </p>
        </div>
      </div>
    </section>
  );
}
