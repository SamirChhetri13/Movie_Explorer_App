import FavoriteButton from "./FavoriteButton";

function MovieCard({ movie, toggleFavorite }) {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:scale-105 duration-300">

      <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-80 object-cover"
      />

      <div className="p-4">

        <div className="flex justify-between">

          <h2 className="text-xl font-bold">
            {movie.title}
          </h2>

          <FavoriteButton
            isFavorite={movie.favorite}
            onToggle={() => toggleFavorite(movie.id)}
          />

        </div>

        <p className="text-gray-400 mt-2">
          {movie.genre}
        </p>

        <div className="flex justify-between mt-4 text-sm">

          <span>{movie.year}</span>

          <span>{movie.duration}</span>

          <span>⭐ {movie.rating}</span>

        </div>

      </div>

    </div>
  );
}

export default MovieCard;