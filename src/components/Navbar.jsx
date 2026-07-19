import SearchBar from "./SearchBar";

function Navbar({
  searchTerm,
  setSearchTerm,
  suggestions = [],
  onSelectSuggestion,
  recentSearches = [],
  onClearRecentSearches,
  onAddRecentSearch,
  favoritesCount = 0,
  activeTab,
  setActiveTab,
  theme,
  toggleTheme,
}) {
  return (
    <header className="bg-gray-950/80 dark:bg-gray-950/80 light:bg-white/80 backdrop-blur-md border-b border-white/5 dark:border-white/5 light:border-gray-200 sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row gap-4 justify-between items-center">
        {/* Left Side: Logo & Navigation Tabs */}
        <div className="flex items-center gap-8 w-full sm:w-auto justify-between sm:justify-start">
          <button
            onClick={() => setActiveTab("home")}
            className="text-2xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-600 cursor-pointer"
          >
            CinemaVerse
          </button>

          <nav className="flex items-center gap-1.5" aria-label="Main Navigation">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition duration-200 cursor-pointer ${
                activeTab === "home"
                  ? "bg-white/10 dark:bg-white/10 light:bg-gray-100 text-white dark:text-white light:text-gray-900"
                  : "text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-gray-900"
              }`}
            >
              Browse
            </button>
            <button
              onClick={() => setActiveTab("favorites")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold tracking-wide transition duration-200 flex items-center gap-2 cursor-pointer ${
                activeTab === "favorites"
                  ? "bg-white/10 dark:bg-white/10 light:bg-gray-100 text-white dark:text-white light:text-gray-900"
                  : "text-gray-400 hover:text-white dark:text-gray-400 dark:hover:text-white light:text-gray-600 light:hover:text-gray-900"
              }`}
            >
              <span>Favorites</span>
              {favoritesCount > 0 && (
                <span className="bg-red-500 text-white px-2 py-0.5 rounded-full text-[10px] font-bold">
                  {favoritesCount}
                </span>
              )}
            </button>
          </nav>
        </div>

        {/* Right Side: SearchBar & Theme Toggle */}
        <div className="flex items-center gap-4 w-full sm:w-auto flex-grow sm:flex-grow-0 justify-end">
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            suggestions={suggestions}
            onSelectSuggestion={onSelectSuggestion}
            recentSearches={recentSearches}
            onClearRecentSearches={onClearRecentSearches}
            onAddRecentSearch={onAddRecentSearch}
          />

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-white/5 dark:bg-white/5 light:bg-gray-100 hover:bg-white/10 dark:hover:bg-white/10 light:hover:bg-gray-200 text-gray-300 dark:text-gray-300 light:text-gray-600 hover:text-white transition duration-200 cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;