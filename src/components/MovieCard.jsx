import { useState } from "react";
import FavoriteButton from "./FavoriteButton";

function MovieCard({ movie, toggleFavorite, isFavorite, onSelectMovie }) {
  const [imageError, setImageError] = useState(false);

  // Fallback image using generate_image style placeholder or unplash placeholder
  const fallbackImage = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=60";

  return (
    <article
      onClick={() => onSelectMovie(movie)}
      className="group bg-gray-900 border border-white/5 hover:border-white/10 rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 cursor-pointer relative flex flex-col h-full"
    >
      {/* Favorite Button Overlay (Top Right) */}
      <div className="absolute top-3 right-3 z-10">
        <FavoriteButton
          isFavorite={isFavorite}
          onToggle={() => toggleFavorite(movie.id)}
        />
      </div>

      {/* Image Container */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-950">
        <img
          src={imageError ? fallbackImage : movie.image}
          alt={`Poster for ${movie.title}`}
          onError={() => setImageError(true)}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Rating Badge (Bottom Left overlay) */}
        <div className="absolute bottom-3 left-3 bg-gray-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 flex items-center gap-1.5 text-xs font-bold text-emerald-400">
          <span>★</span>
          <span>{movie.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col justify-between flex-grow">
        <div>
          <span className="text-[10px] font-bold tracking-wider uppercase text-red-500">
            {movie.genre}
          </span>
          <h3 className="text-base font-bold text-white group-hover:text-red-400 transition-colors duration-200 mt-1 line-clamp-1">
            {movie.title}
          </h3>
        </div>

        <div className="flex justify-between items-center text-xs text-gray-400 mt-3 pt-3 border-t border-white/5 font-semibold">
          <span>{movie.year}</span>
          <span className="flex items-center gap-1.5">
            <span>🕒</span>
            <span>{movie.duration}</span>
          </span>
        </div>
      </div>
    </article>
  );
}

export default MovieCard;