import { useEffect, useRef, useState } from "react";

function SearchBar({
  searchTerm,
  setSearchTerm,
  suggestions = [],
  onSelectSuggestion,
  recentSearches = [],
  onClearRecentSearches,
  onAddRecentSearch,
}) {
  const inputRef = useRef(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Focus search input when user presses '/' key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "/" && document.activeElement !== inputRef.current) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Handle clicking outside of dropdown to close it
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        !inputRef.current?.contains(e.target)
      ) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
    setShowDropdown(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && searchTerm.trim() !== "") {
      onAddRecentSearch(searchTerm.trim());
      setShowDropdown(false);
    }
  };

  const handleSelectSuggestionItem = (title) => {
    onSelectSuggestion(title);
    onAddRecentSearch(title);
    setShowDropdown(false);
  };

  return (
    <div className="relative w-full max-w-md" ref={dropdownRef}>
      <div className="relative flex items-center">
        {/* Search Icon */}
        <span className="absolute left-3.5 text-gray-400 pointer-events-none select-none text-base">
          🔍
        </span>

        {/* Input Field */}
        <input
          ref={inputRef}
          type="text"
          placeholder="Search movies... (Press '/' to focus)"
          value={searchTerm}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setShowDropdown(true)}
          className="w-full bg-white/5 focus:bg-white/10 text-white placeholder-gray-400 pl-10 pr-10 py-2.5 rounded-full border border-white/10 focus:border-red-500/50 outline-none transition-all duration-300 text-sm font-medium tracking-wide shadow-inner focus:shadow-red-500/5"
          aria-label="Search movies"
        />

        {/* Clear/Cross Button */}
        {searchTerm && (
          <button
            onClick={() => {
              setSearchTerm("");
              inputRef.current?.focus();
            }}
            className="absolute right-3.5 text-gray-400 hover:text-white transition duration-200 text-sm font-semibold p-1 leading-none cursor-pointer"
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {/* Suggestions and Recent Searches Dropdown */}
      {showDropdown && (suggestions.length > 0 || recentSearches.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-gray-950/95 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-xl z-50 overflow-hidden animate-fade-in max-h-80 overflow-y-auto">
          {/* Suggestions List */}
          {suggestions.length > 0 && (
            <div className="py-2.5">
              <div className="px-4 py-1 text-xs font-bold uppercase tracking-wider text-gray-500">
                Suggestions
              </div>
              <ul>
                {suggestions.map((movie) => (
                  <li key={movie.id}>
                    <button
                      onClick={() => handleSelectSuggestionItem(movie.title)}
                      className="w-full text-left px-4 py-2 hover:bg-white/10 text-white transition-colors duration-150 text-sm flex items-center justify-between cursor-pointer"
                    >
                      <span className="font-medium">{movie.title}</span>
                      <span className="text-xs text-gray-400 bg-white/5 px-2 py-0.5 rounded">
                        {movie.genre}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Divider */}
          {suggestions.length > 0 && recentSearches.length > 0 && (
            <div className="border-t border-white/10" />
          )}

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="py-2.5">
              <div className="px-4 py-1 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Recent Searches
                </span>
                <button
                  onClick={onClearRecentSearches}
                  className="text-xs text-red-400 hover:text-red-300 font-semibold tracking-wide hover:underline cursor-pointer"
                >
                  Clear All
                </button>
              </div>
              <ul className="mt-1">
                {recentSearches.map((search, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => handleSelectSuggestionItem(search)}
                      className="w-full text-left px-4 py-2 hover:bg-white/10 text-gray-300 hover:text-white transition-colors duration-150 text-sm flex items-center gap-2.5 cursor-pointer"
                    >
                      <span className="text-gray-500">🕒</span>
                      <span>{search}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;