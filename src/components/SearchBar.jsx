const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search Books..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="search"
    />
  );
};

export default SearchBar;