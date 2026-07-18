function SearchBar() {
  return (
    <input
      type="text"
      placeholder="Search movies..."
      className="bg-gray-800 rounded-lg px-4 py-2 outline-none w-72"
        value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="
      w-full
      md:w-80
      px-4
      py-2
      rounded-lg
      bg-gray-800
      text-white
      outline-none
      "
    />
  );
}

export default SearchBar;