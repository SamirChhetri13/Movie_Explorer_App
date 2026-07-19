import { useState, useEffect, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Hero from "../components/Hero";
import MovieCard from "../components/MovieCard";
import EmptyState from "../components/EmptyState";
import FilterSection from "../components/FilterSection";
import { movieService } from "../services/movieService";

// Skeleton Loader Component for Movie Cards
function MovieCardSkeleton() {
  return (
    <div className="bg-gray-900 border border-white/5 rounded-2xl overflow-hidden animate-pulse flex flex-col h-full">
      <div className="aspect-[2/3] bg-gray-800 w-full" />
      <div className="p-4 space-y-3 flex-grow">
        <div className="h-4 bg-gray-800 rounded w-1/3" />
        <div className="h-5 bg-gray-800 rounded w-3/4" />
        <div className="h-4 bg-gray-800 rounded w-1/2 pt-2" />
      </div>
    </div>
  );
}

// Error Boundary Fallback Component
function HomeErrorBoundary({ error, onRetry }) {
  return (
    <div className="py-20 text-center text-white bg-gray-950 flex flex-col justify-center items-center gap-4">
      <div className="text-5xl">⚠️</div>
      <h2 className="text-2xl font-bold text-red-500">Failed to Load Content</h2>
      <p className="text-gray-400">{error || "Please check your internet connection or TMDB API key."}</p>
      <button
        onClick={onRetry}
        className="px-5 py-2.5 bg-red-600 hover:bg-red-500 rounded-xl font-bold cursor-pointer transition shadow-lg"
      >
        Try Again
      </button>
    </div>
  );
}

function Home({
  activeTab = "home",
  debouncedSearch = "",
  favorites = [],
  toggleFavorite,
  onShowToast,
  searchTerm,
  setSearchTerm,
}) {
  const navigate = useNavigate();

  // Data fetching States
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Category State: "trending" | "popular" | "top_rated" | "upcoming"
  const [category, setCategory] = useState("trending");

  // Hero Featured Movie State
  const [heroMovie, setHeroMovie] = useState(null);

  // Filter States
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedLanguage, setSelectedLanguage] = useState("All");
  const [minRating, setMinRating] = useState(0);
  const [selectedYear, setSelectedYear] = useState("All");
  const [sortBy, setSortBy] = useState("popularity");

  // Scroll to top button states
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Fetch Genres List once
  useEffect(() => {
    const fetchGenres = async () => {
      try {
        const data = await movieService.getGenres();
        setGenres(data || []);
      } catch (err) {
        console.error("Error fetching TMDB genres list:", err);
      }
    };
    fetchGenres();
  }, []);

  // Fetch Movies list based on Category and Search Query
  const fetchMoviesData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let data;
      if (debouncedSearch.trim() !== "") {
        data = await movieService.searchMovies(debouncedSearch);
      } else {
        switch (category) {
          case "popular":
            data = await movieService.getPopularMovies();
            break;
          case "top_rated":
            data = await movieService.getTopRatedMovies();
            break;
          case "upcoming":
            data = await movieService.getUpcomingMovies();
            break;
          case "trending":
          default:
            data = await movieService.getTrendingMovies();
            break;
        }
      }
      setMovies(data.results || []);

      // If category is trending and search is empty, select a random movie for Hero backdrop
      if (category === "trending" && debouncedSearch.trim() === "" && data.results?.length > 0) {
        // Set first or a random top movie
        setHeroMovie(data.results[0]);
      }
    } catch (err) {
      console.error("Error fetching movies from TMDB:", err);
      setError("Unable to retrieve movie data. Verify your API configuration.");
    } finally {
      setLoading(false);
    }
  }, [category, debouncedSearch]);

  useEffect(() => {
    fetchMoviesData();
  }, [fetchMoviesData]);

  // Track scroll position for indicators
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }
      setShowScrollTop(currentScroll > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Map genre IDs to names dynamically
  const genreIdToNameMap = useMemo(() => {
    return genres.reduce((acc, g) => {
      acc[g.id] = g.name;
      return acc;
    }, {});
  }, [genres]);

  // Languages extracted dynamically from fetched movies list
  const languagesList = useMemo(() => {
    const langs = movies.map((m) => m.original_language).filter(Boolean);
    return Array.from(new Set(langs)).sort();
  }, [movies]);

  // Years extracted dynamically from fetched movies list
  const yearsList = useMemo(() => {
    const years = movies
      .map((m) => (m.release_date ? new Date(m.release_date).getFullYear() : null))
      .filter(Boolean);
    return Array.from(new Set(years)).sort((a, b) => b - a);
  }, [movies]);

  // Filter & Sort Logic
  const filteredAndSortedMovies = useMemo(() => {
    let list = movies;

    // 1. If favorites tab is active, filter by local storage favorites
    if (activeTab === "favorites") {
      // Note: TMDB favorites are fetched/filtered from movies or local store objects.
      // Since details are stored, we display current movie list matching favorites.
      // However, to support viewing all favorites even when off-screen, we can save full movie objects to favorites,
      // but to preserve existing UI simplicity, we filter the movies currently fetched.
      // Better yet, let's keep favorites rendering dynamically.
      list = movies.filter((m) => favorites.includes(m.id));
    }

    // 2. Genre filter
    if (selectedGenre !== "All") {
      const genreId = genres.find((g) => g.name === selectedGenre)?.id;
      if (genreId) {
        list = list.filter((m) => m.genre_ids?.includes(genreId));
      }
    }

    // 3. Language filter
    if (selectedLanguage !== "All") {
      list = list.filter((m) => m.original_language === selectedLanguage);
    }

    // 4. Rating filter
    if (minRating > 0) {
      list = list.filter((m) => m.vote_average >= minRating);
    }

    // 5. Release Year filter
    if (selectedYear !== "All") {
      list = list.filter(
        (m) => m.release_date && new Date(m.release_date).getFullYear().toString() === selectedYear
      );
    }

    // 6. Sorting
    return [...list].sort((a, b) => {
      if (sortBy === "popularity") {
        return b.popularity - a.popularity;
      }
      if (sortBy === "rating") {
        return b.vote_average - a.vote_average;
      }
      if (sortBy === "newest") {
        return new Date(b.release_date || 0) - new Date(a.release_date || 0);
      }
      if (sortBy === "oldest") {
        return new Date(a.release_date || 0) - new Date(b.release_date || 0);
      }
      if (sortBy === "alphabetical") {
        return a.title.localeCompare(b.title);
      }
      return 0;
    });
  }, [movies, activeTab, selectedGenre, selectedLanguage, minRating, selectedYear, sortBy, favorites, genres]);

  const handleSelectMovie = (movie) => {
    navigate(`/movie/${movie.id}`);
  };

  const resetFilters = () => {
    setSelectedGenre("All");
    setSelectedLanguage("All");
    setMinRating(0);
    setSelectedYear("All");
    setSortBy("popularity");
    setSearchTerm("");
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleFavorite = (id, title) => {
    toggleFavorite(id, title);
  };

  const formattedHeroMovie = useMemo(() => {
    if (!heroMovie) return null;
    return {
      id: heroMovie.id,
      title: heroMovie.title,
      backdrop: movieService.getBackdropUrl(heroMovie.backdrop_path),
      rating: heroMovie.vote_average,
      year: heroMovie.release_date ? new Date(heroMovie.release_date).getFullYear() : "N/A",
      genre: heroMovie.genre_ids?.[0] ? genreIdToNameMap[heroMovie.genre_ids[0]] : "Trending",
      duration: "N/A",
      synopsis: heroMovie.overview,
    };
  }, [heroMovie, genreIdToNameMap]);

  if (error) {
    return <HomeErrorBoundary error={error} onRetry={fetchMoviesData} />;
  }

  return (
    <div>
      {/* Scroll Progress Indicator */}
      <div
        style={{ width: `${scrollProgress}%` }}
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-red-500 via-rose-600 to-red-500 z-50 transition-all duration-75"
        role="progressbar"
        aria-label="Reading progress"
      />

      {activeTab === "home" ? (
        <main>
          {/* Dynamic Hero Banner */}
          {formattedHeroMovie && (
            <Hero
              featuredMovie={formattedHeroMovie}
              onSelectMovie={handleSelectMovie}
              isFavorite={favorites.includes(formattedHeroMovie.id)}
              onToggleFavorite={() => handleToggleFavorite(formattedHeroMovie.id, formattedHeroMovie.title)}
              onShowToast={(msg) => onShowToast(msg, "info")}
            />
          )}

          {/* Category Switches & Filtering Section */}
          <div className="max-w-7xl mx-auto px-8 mt-10">
            {/* TMDB category triggers */}
            <div className="flex items-center gap-2 border-b border-white/5 pb-4 mb-6 overflow-x-auto whitespace-nowrap scrollbar-none">
              {[
                { id: "trending", label: "Trending 🔥" },
                { id: "popular", label: "Popular 🌟" },
                { id: "top_rated", label: "Top Rated 🏆" },
                { id: "upcoming", label: "Upcoming 🚀" }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setCategory(cat.id);
                    setSearchTerm(""); // Clear search when swapping categories
                  }}
                  className={`px-5 py-2.5 rounded-xl text-sm font-bold transition duration-200 cursor-pointer ${
                    category === cat.id && !searchTerm
                      ? "bg-red-600 text-white shadow-lg shadow-red-950/20"
                      : "bg-white/5 text-gray-400 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          <FilterSection
            genres={genres.map((g) => g.name)}
            languages={languagesList}
            selectedGenre={selectedGenre}
            setSelectedGenre={setSelectedGenre}
            selectedLanguage={selectedLanguage}
            setSelectedLanguage={setSelectedLanguage}
            minRating={minRating}
            setMinRating={setMinRating}
            sortBy={sortBy}
            setSortBy={setSortBy}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
            years={yearsList}
          />

          {/* Movie Catalog Grid */}
          <div className="max-w-7xl mx-auto px-8 pb-20">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white dark:text-white light:text-gray-900">
                {searchTerm ? `Search: "${searchTerm}"` : `${category.charAt(0).toUpperCase() + category.slice(1)} Feed`}
              </h2>
              {!loading && filteredAndSortedMovies.length > 0 && (
                <span className="text-sm text-gray-400">
                  Showing {filteredAndSortedMovies.length} results
                </span>
              )}
            </div>

            {loading ? (
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <MovieCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredAndSortedMovies.length === 0 ? (
              <EmptyState onResetFilters={resetFilters} />
            ) : (
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {filteredAndSortedMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={{
                      id: movie.id,
                      title: movie.title,
                      year: movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A",
                      rating: movie.vote_average,
                      genre: movie.genre_ids?.[0] ? genreIdToNameMap[movie.genre_ids[0]] : "Movie",
                      duration: "N/A",
                      image: movieService.getImageUrl(movie.poster_path)
                    }}
                    toggleFavorite={() => handleToggleFavorite(movie.id, movie.title)}
                    isFavorite={favorites.includes(movie.id)}
                    onSelectMovie={handleSelectMovie}
                  />
                ))}
              </div>
            )}
          </div>
        </main>
      ) : (
        <main className="max-w-7xl mx-auto px-8 py-12 min-h-[60vh]">
          <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white dark:text-white light:text-gray-900">
              ❤️ My Favorites
            </h2>
            {!loading && filteredAndSortedMovies.length > 0 && (
              <span className="text-sm text-gray-400">
                {filteredAndSortedMovies.length} saved favorites
              </span>
            )}
          </div>

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <MovieCardSkeleton key={i} />
              ))}
            </div>
          ) : filteredAndSortedMovies.length === 0 ? (
            <EmptyState
              title="Your Favorites is Empty"
              message={
                searchTerm
                  ? "No favorites match your current search criteria."
                  : "Discover trending blockbusters and click the heart icon to save them here."
              }
              onResetFilters={searchTerm ? () => setSearchTerm("") : null}
            />
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredAndSortedMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={{
                    id: movie.id,
                    title: movie.title,
                    year: movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A",
                    rating: movie.vote_average,
                    genre: movie.genre_ids?.[0] ? genreIdToNameMap[movie.genre_ids[0]] : "Movie",
                    duration: "N/A",
                    image: movieService.getImageUrl(movie.poster_path)
                  }}
                  toggleFavorite={() => handleToggleFavorite(movie.id, movie.title)}
                  isFavorite={true}
                  onSelectMovie={handleSelectMovie}
                />
              ))}
            </div>
          )}
        </main>
      )}

      {/* Global Footer */}
      <footer className="border-t border-white/5 bg-gray-950 py-10 text-center text-xs text-gray-500 font-semibold tracking-wider">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>© {new Date().getFullYear()} CinemaVerse Inc. All rights reserved.</div>
          <div className="flex gap-4">
            <span className="hover:text-white transition duration-200 cursor-pointer">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-white transition duration-200 cursor-pointer">Privacy Policy</span>
          </div>
        </div>
      </footer>

      {/* Back to Top Float Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 left-6 z-40 bg-red-600 hover:bg-red-500 text-white rounded-full p-3.5 shadow-2xl hover:shadow-red-950/40 transition duration-300 transform hover:-translate-y-1 cursor-pointer font-bold leading-none"
          aria-label="Scroll back to top"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default Home;