export default function SearchBar({ search, setSearch }) {
  return (
    <div className="w-full p-4">
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search for products..."
        className="border w-full p-3 rounded-lg shadow-sm"
      />
    </div>
  );
}