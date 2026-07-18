import SearchBar from "./SearchBar";

function Navbar() {
  return (
    <nav className="bg-gray-950 sticky top-0">

      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">

        <h1 className="text-3xl font-bold text-red-500">
          MovieExplorer
        </h1>

          <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />


      </div>

    </nav>
  );
}

export default Navbar;