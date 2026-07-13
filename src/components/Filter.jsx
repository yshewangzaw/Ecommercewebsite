export default function Filter({ setSort }) {
  return (
    <div className="flex gap-4 mb-6">
      <button
        onClick={() => setSort("low")}
        className="bg-gray-200 px-4 py-2 rounded"
      >
        Price Low - High
      </button>

      <button
        onClick={() => setSort("high")}
        className="bg-gray-200 px-4 py-2 rounded"
      >
        Price High - Low
      </button>

      <button
        onClick={() => setSort("new")}
        className="bg-gray-200 px-4 py-2 rounded"
      >
        Newest
      </button>
    </div>
  );
}
