import { useState } from "react";

function FilterSection({
  genres = [],
  languages = [],
  selectedGenre,
  setSelectedGenre,
  selectedLanguage,
  setSelectedLanguage,
  minRating,
  setMinRating,
  sortBy,
  setSortBy,
  selectedYear,
  setSelectedYear,
  years = [],
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="max-w-7xl mx-auto px-8 mb-8">
      {/* Filter Toggle Button */}
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <h3 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
          <span>🎬</span> Explore Movies
        </h3>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-4 py-2 rounded-xl transition duration-200 text-sm font-semibold tracking-wide cursor-pointer"
        >
          <span>⚙️</span>
          <span>{isOpen ? "Hide Filters" : "Show Filters & Sorting"}</span>
        </button>
      </div>

      {/* Filter Controls Panel */}
      {isOpen && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-6 p-6 bg-white/[0.02] border border-white/5 rounded-2xl animate-slide-down">
          {/* Genre Filter */}
          <div className="flex flex-col gap-2">
            <label htmlFor="genre-select" className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Genre
            </label>
            <select
              id="genre-select"
              value={selectedGenre}
              onChange={(e) => setSelectedGenre(e.target.value)}
              className="bg-gray-900 border border-white/10 text-white rounded-xl px-3.5 py-2.5 outline-none focus:border-red-500/50 text-sm font-medium"
            >
              <option value="All">All Genres</option>
              {genres.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {/* Language Filter */}
          <div className="flex flex-col gap-2">
            <label htmlFor="lang-select" className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Language
            </label>
            <select
              id="lang-select"
              value={selectedLanguage}
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className="bg-gray-900 border border-white/10 text-white rounded-xl px-3.5 py-2.5 outline-none focus:border-red-500/50 text-sm font-medium"
            >
              <option value="All">All Languages</option>
              {languages.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>

          {/* Rating Filter */}
          <div className="flex flex-col gap-2">
            <label htmlFor="rating-select" className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Minimum Rating
            </label>
            <select
              id="rating-select"
              value={minRating}
              onChange={(e) => setMinRating(parseFloat(e.target.value))}
              className="bg-gray-900 border border-white/10 text-white rounded-xl px-3.5 py-2.5 outline-none focus:border-red-500/50 text-sm font-medium"
            >
              <option value="0">Any Rating</option>
              <option value="8.5">★ 8.5+ Stars</option>
              <option value="8.0">★ 8.0+ Stars</option>
              <option value="7.5">★ 7.5+ Stars</option>
            </select>
          </div>

          {/* Release Year Filter */}
          <div className="flex flex-col gap-2">
            <label htmlFor="year-select" className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Release Year
            </label>
            <select
              id="year-select"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-gray-900 border border-white/10 text-white rounded-xl px-3.5 py-2.5 outline-none focus:border-red-500/50 text-sm font-medium"
            >
              <option value="All">All Years</option>
              {years.map((y) => (
                <option key={y} value={y.toString()}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By Filter */}
          <div className="flex flex-col gap-2">
            <label htmlFor="sort-select" className="text-xs font-bold uppercase tracking-wider text-gray-400">
              Sort By
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-gray-900 border border-white/10 text-white rounded-xl px-3.5 py-2.5 outline-none focus:border-red-500/50 text-sm font-medium"
            >
              <option value="popularity">Popularity (High)</option>
              <option value="rating">Rating (Highest)</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="alphabetical">Title (A-Z)</option>
            </select>
          </div>
        </div>
      )}
    </section>
  );
}

export default FilterSection;
