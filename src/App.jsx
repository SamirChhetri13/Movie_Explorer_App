import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { useDebounce } from "./hooks/useDebounce";
import { movieService } from "./services/movieService";

// Helper layout component to manage global header & route context
function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  // Theme State
  const [theme, setTheme] = useLocalStorage("theme", "dark");

  // Search States
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearch = useDebounce(searchTerm, 500);

  // Favorites & Search History State
  const [favorites, setFavorites] = useLocalStorage("favorites", []);
  const [recentSearches, setRecentSearches] = useLocalStorage("recentSearches", []);

  // Suggestions for autocomplete search dropdown (max 5 items)
  const [searchSuggestions, setSearchSuggestions] = useState([]);

  // Toast Notification State
  const [toast, setToast] = useState(null);

  // Synchronize CSS class for theme
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.add("light");
      root.classList.remove("dark");
    }
  }, [theme]);

  // Fetch search suggestions from API when query changes
  useEffect(() => {
    const getSuggestions = async () => {
      if (searchTerm.trim() === "") {
        setSearchSuggestions([]);
        return;
      }
      try {
        const data = await movieService.searchMovies(searchTerm);
        setSearchSuggestions(data.results.slice(0, 5));
      } catch (err) {
        console.error("Error fetching suggestions:", err);
      }
    };
    getSuggestions();
  }, [searchTerm]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const toggleFavorite = (id, movieTitle) => {
    if (favorites.includes(id)) {
      setFavorites((prev) => prev.filter((favId) => favId !== id));
      showToast(`Removed "${movieTitle || "Movie"}" from favorites.`, "info");
    } else {
      setFavorites((prev) => [...prev, id]);
      showToast(`Added "${movieTitle || "Movie"}" to favorites!`, "success");
    }
  };

  const handleAddRecentSearch = (term) => {
    if (!term || recentSearches.includes(term)) return;
    setRecentSearches((prev) => [term, ...prev.slice(0, 4)]);
  };

  const handleClearRecentSearches = () => {
    setRecentSearches([]);
    showToast("Cleared search history", "info");
  };

  // Synchronize active tab based on route
  const activeTab = location.pathname === "/favorites" ? "favorites" : "home";
  const setActiveTab = (tab) => {
    setSearchTerm(""); // Reset search on tab switch
    if (tab === "home") {
      navigate("/");
    } else if (tab === "favorites") {
      navigate("/favorites");
    }
  };

  // Handle selecting a search suggestion or executing a search
  const handleSelectSuggestion = (title) => {
    setSearchTerm(title);
    if (location.pathname !== "/" && location.pathname !== "/favorites") {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white font-sans transition-colors duration-300 selection:bg-red-500 selection:text-white dark:bg-gray-950 light:bg-gray-50 light:text-gray-950">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        suggestions={searchSuggestions}
        onSelectSuggestion={handleSelectSuggestion}
        recentSearches={recentSearches}
        onClearRecentSearches={handleClearRecentSearches}
        onAddRecentSearch={handleAddRecentSearch}
        favoritesCount={favorites.length}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              activeTab="home"
              debouncedSearch={debouncedSearch}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              onShowToast={showToast}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        />
        <Route
          path="/favorites"
          element={
            <Home
              activeTab="favorites"
              debouncedSearch={debouncedSearch}
              favorites={favorites}
              toggleFavorite={toggleFavorite}
              onShowToast={showToast}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        />
        <Route
          path="/movie/:id"
          element={
            <MovieDetails
              favorites={favorites}
              toggleFavorite={(id) => {
                // Fetch title if movie loaded, otherwise generic string
                toggleFavorite(id);
              }}
              onShowToast={showToast}
            />
          }
        />
      </Routes>

      {/* Global Toast manager alerts */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;