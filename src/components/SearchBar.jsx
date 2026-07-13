export default function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="
        w-full
        border
        rounded-lg
        px-4
        py-3
      "
    />
  );
}
