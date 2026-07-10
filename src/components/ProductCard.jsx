import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg p-4 shadow">
      <img src={product.image} className="w-full h-48 object-cover" />

      <h2 className="text-xl font-bold">{product.name}</h2>

      <p>{product.price} Birr</p>

      <Link to={`/products/${product.id}`}>
        <button className="bg-blue-600 text-white px-4 py-2 rounded mt-3">
          View Details
        </button>
      </Link>
    </div>
  );
}
