export default function Categories() {
  return (
    <section className="px-10 py-16">
      <h2 className="text-3xl font-bold text-center mb-10">Shop by Category</h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        <div className="bg-gray-100 p-6 rounded-lg text-center hover:shadow-lg cursor-pointer">
          Electronics
        </div>

        <div className="bg-gray-100 p-6 rounded-lg text-center hover:shadow-lg cursor-pointer">
          Fashion
        </div>

        <div className="bg-gray-100 p-6 rounded-lg text-center hover:shadow-lg cursor-pointer">
          Furniture
        </div>

        <div className="bg-gray-100 p-6 rounded-lg text-center hover:shadow-lg cursor-pointer">
          Beauty
        </div>

        <div className="bg-gray-100 p-6 rounded-lg text-center hover:shadow-lg cursor-pointer">
          Sports
        </div>
      </div>
    </section>
  );
}
