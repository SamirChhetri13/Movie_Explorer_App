import { useEffect, useState, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { movieService } from "../services/movieService";
import MovieCard from "../components/MovieCard";

function MovieDetails({ favorites = [], toggleFavorite, onShowToast }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailer, setTrailer] = useState(null);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Scroll to top when movie ID changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [id]);

  useEffect(() => {
    const fetchMovieData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Fetch detailed movie info
        const details = await movieService.getMovieDetails(id);
        setMovie(details);

        // Fetch cast details (limit to top 8)
        const credits = await movieService.getMovieCredits(id);
        setCast(credits.cast.slice(0, 8));

        // Fetch trailers (find YouTube trailer)
        const videosData = await movieService.getMovieVideos(id);
        const youtubeTrailer = videosData.results.find(
          (video) => video.site === "YouTube" && (video.type === "Trailer" || video.type === "Teaser")
        );
        setTrailer(youtubeTrailer || null);

        // Fetch similar movies (limit to 4)
        const similar = await movieService.getSimilarMovies(id);
        setSimilarMovies(similar.results.slice(0, 4));
      } catch (err) {
        console.error("Error fetching movie details:", err);
        setError("Failed to load movie details. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovieData();
  }, [id]);

  const isFavorite = useMemo(() => {
    return favorites.includes(Number(id));
  }, [favorites, id]);

  const formatCurrency = (amount) => {
    if (!amount) return "N/A";
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    onShowToast("Link copied to clipboard!", "success");
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-12 animate-pulse space-y-8">
        {/* Banner Skeleton */}
        <div className="h-[300px] md:h-[450px] bg-gray-800 rounded-3xl" />
        {/* Info Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="h-10 bg-gray-800 rounded w-3/4" />
            <div className="h-6 bg-gray-800 rounded w-1/2" />
            <div className="h-32 bg-gray-800 rounded" />
          </div>
          <div className="bg-gray-900 border border-white/5 rounded-3xl p-6 h-64 space-y-4">
            <div className="h-6 bg-gray-800 rounded w-1/3" />
            <div className="h-4 bg-gray-800 rounded w-2/3" />
            <div className="h-4 bg-gray-800 rounded w-1/2" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-24 text-center space-y-6">
        <div className="text-6xl">⚠️</div>
        <h2 className="text-2xl font-bold text-red-500">{error || "Movie Not Found"}</h2>
        <button
          onClick={() => navigate(-1)}
          className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 font-bold transition duration-200 cursor-pointer"
        >
          Go Back
        </button>
      </div>
    );
  }

  const backdropUrl = movieService.getBackdropUrl(movie.backdrop_path);
  const posterUrl = movieService.getImageUrl(movie.poster_path);

  return (
    <main className="pb-24 animate-fade-in">
      {/* 1. Backdrop banner */}
      <section className="relative h-[300px] md:h-[480px] w-full bg-gray-950 flex items-end">
        <div className="absolute inset-0">
          {backdropUrl ? (
            <img
              src={backdropUrl}
              alt={`Backdrop for ${movie.title}`}
              className="w-full h-full object-cover opacity-40"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-gray-900 to-gray-950" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/60 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-8 pb-10 w-full z-10 flex flex-col md:flex-row gap-6 md:gap-8 items-start md:items-end">
          {/* Poster Art overlaying banner */}
          {posterUrl && (
            <div className="w-32 md:w-48 aspect-[2/3] rounded-2xl overflow-hidden shadow-2xl border border-white/10 flex-shrink-0 -mb-20 md:-mb-24 bg-gray-900 hidden sm:block">
              <img src={posterUrl} alt={movie.title} className="w-full h-full object-cover" />
            </div>
          )}
          
          <div className="flex-grow space-y-3">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-md">
              {movie.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-xs md:text-sm text-gray-300 font-semibold">
              <span className="text-emerald-400">★ {movie.vote_average?.toFixed(1)} Rating</span>
              <span>•</span>
              <span>{movie.release_date ? new Date(movie.release_date).getFullYear() : "N/A"}</span>
              <span>•</span>
              <span>{movie.runtime}m</span>
              <span>•</span>
              <span className="bg-white/10 px-2 py-0.5 rounded text-white text-xs">
                {movie.genres?.map((g) => g.name).join(", ")}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Content Details Layout */}
      <div className="max-w-7xl mx-auto px-8 mt-24 md:mt-32 grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* Left Column: Synopsis, Cast, Trailer */}
        <div className="lg:col-span-2 space-y-12">
          {/* Synopsis */}
          <section className="space-y-3">
            <h2 className="text-xl font-bold border-l-4 border-red-500 pl-3">Synopsis</h2>
            <p className="text-gray-300 leading-relaxed text-base">
              {movie.overview || "No overview available for this movie."}
            </p>
          </section>

          {/* Cast */}
          {cast.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold border-l-4 border-red-500 pl-3">Top Cast</h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {cast.map((actor) => (
                  <div key={actor.id} className="bg-white/[0.02] border border-white/5 p-3 rounded-xl flex flex-col items-center text-center space-y-2">
                    <div className="w-16 h-16 rounded-full overflow-hidden bg-gray-800">
                      {actor.profile_path ? (
                        <img
                          src={movieService.getImageUrl(actor.profile_path, "w185")}
                          alt={actor.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500 text-xs">👤</div>
                      )}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white line-clamp-1">{actor.name}</div>
                      <div className="text-xs text-gray-400 line-clamp-1">{actor.character}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* YouTube Trailer */}
          {trailer && (
            <section className="space-y-4">
              <h2 className="text-xl font-bold border-l-4 border-red-500 pl-3">Official Trailer</h2>
              <div className="aspect-video w-full rounded-2xl overflow-hidden shadow-xl border border-white/5">
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title={`${movie.title} Trailer`}
                  className="w-full h-full"
                  allowFullScreen
                />
              </div>
            </section>
          )}
        </div>

        {/* Right Column: Metadata & Quick Actions */}
        <div className="space-y-6">
          {/* Action Box */}
          <div className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 space-y-4 shadow-lg">
            <h3 className="font-bold text-lg text-white">Movie Info</h3>
            
            <div className="space-y-3.5 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Release Date</span>
                <span className="font-semibold text-white">{movie.release_date || "N/A"}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Original Language</span>
                <span className="font-semibold text-white uppercase">{movie.original_language || "N/A"}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Budget</span>
                <span className="font-semibold text-white">{formatCurrency(movie.budget)}</span>
              </div>
              <div className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-gray-400">Revenue</span>
                <span className="font-semibold text-white">{formatCurrency(movie.revenue)}</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-gray-400">Production Companies</span>
                <span className="font-semibold text-white text-xs leading-relaxed">
                  {movie.production_companies?.map((c) => c.name).join(", ") || "N/A"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={() => toggleFavorite(movie.id)}
                className={`flex-grow py-3 rounded-xl border font-bold flex items-center justify-center gap-2 transition duration-200 cursor-pointer text-sm ${
                  isFavorite
                    ? "bg-rose-950/30 border-rose-500/50 text-rose-400 hover:bg-rose-900/30"
                    : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                }`}
              >
                <span>{isFavorite ? "❤️" : "🤍"}</span>
                <span>{isFavorite ? "Favorite" : "Add to Favs"}</span>
              </button>
              
              <button
                onClick={handleCopyLink}
                className="p-3 bg-white/5 border border-white/10 text-white hover:bg-white/10 rounded-xl transition duration-200 cursor-pointer"
                aria-label="Copy movie link"
              >
                🔗
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Similar Movies Section */}
      {similarMovies.length > 0 && (
        <section className="max-w-7xl mx-auto px-8 mt-16 space-y-6">
          <h2 className="text-2xl font-extrabold text-white">Recommended Movies</h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
            {similarMovies.map((simMovie) => (
              <MovieCard
                key={simMovie.id}
                movie={{
                  id: simMovie.id,
                  title: simMovie.title,
                  year: simMovie.release_date ? new Date(simMovie.release_date).getFullYear() : "N/A",
                  rating: simMovie.vote_average,
                  genre: simMovie.genre_ids?.[0] ? "Movie" : "General", // Placeholder genre or resolved genre
                  duration: "N/A",
                  image: movieService.getImageUrl(simMovie.poster_path)
                }}
                toggleFavorite={toggleFavorite}
                isFavorite={favorites.includes(simMovie.id)}
                onSelectMovie={() => navigate(`/movie/${simMovie.id}`)}
              />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default MovieDetails;
