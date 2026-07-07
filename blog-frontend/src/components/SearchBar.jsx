export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <input
      type="text"
      placeholder="Search posts..."
      className="w-full border rounded-lg p-3 mb-5"
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
}