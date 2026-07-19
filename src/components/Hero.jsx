function Hero({ featuredMovie, onSelectMovie, isFavorite, onToggleFavorite, onShowToast }) {
  if (!featuredMovie) {
    return (
      <section className="relative h-[300px] md:h-[450px] bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">Discover Amazing Movies</h1>
          <p className="text-gray-400 mt-3 text-sm md:text-base">Search, filter, and save your cinematic favorites list.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative min-h-[400px] md:h-[520px] w-full bg-gray-950 flex items-end overflow-hidden">
      {/* Featured Movie Backdrop Image */}
      <div className="absolute inset-0">
        <img
          src={featuredMovie.backdrop}
          alt={`Backdrop for ${featuredMovie.title}`}
          fetchpriority="high"
          className="w-full h-full object-cover opacity-60 transition-transform duration-1000 scale-100"
        />
        {/* Cinematic Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/80 via-transparent to-transparent" />
      </div>

      {/* Featured Content Info */}
      <div className="relative max-w-7xl mx-auto px-8 pb-10 md:pb-16 w-full z-10 flex flex-col items-start gap-4">
        {/* Badge */}
        <span className="bg-red-600/90 text-white font-bold text-xs uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
          FEATURED BLOCKBUSTER
        </span>

        {/* Title */}
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-3xl drop-shadow-md">
          {featuredMovie.title}
        </h1>

        {/* Quick Details */}
        <div className="flex items-center gap-3 text-xs md:text-sm text-gray-300 font-semibold">
          <span className="text-emerald-400">★ {featuredMovie.rating.toFixed(1)} Rating</span>
          <span>•</span>
          <span>{featuredMovie.year}</span>
          <span>•</span>
          <span className="bg-white/10 px-2.5 py-0.5 rounded text-white">{featuredMovie.genre}</span>
          <span>•</span>
          <span>{featuredMovie.duration}</span>
        </div>

        {/* Description / Synopsis */}
        <p className="text-gray-300 text-sm md:text-base max-w-2xl leading-relaxed mt-1 line-clamp-3">
          {featuredMovie.synopsis}
        </p>

        {/* CTA Actions */}
        <div className="flex flex-wrap gap-3 mt-4">
          <button
            onClick={() => onShowToast(`Playing trailer: ${featuredMovie.title}...`)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white rounded-xl font-bold shadow-lg shadow-red-950/30 transition-all transform hover:-translate-y-0.5 cursor-pointer text-sm"
          >
            <span>▶</span> Watch Trailer
          </button>

          <button
            onClick={() => onSelectMovie(featuredMovie)}
            className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/15 text-white border border-white/10 rounded-xl font-bold backdrop-blur-md transition-all transform hover:-translate-y-0.5 cursor-pointer text-sm"
          >
            <span>ℹ</span> More Info
          </button>

          <button
            onClick={onToggleFavorite}
            className={`p-3 rounded-xl border flex items-center justify-center transition-all transform hover:-translate-y-0.5 cursor-pointer text-sm ${
              isFavorite
                ? "bg-rose-950/30 border-rose-500/50 text-rose-500 hover:bg-rose-900/30"
                : "bg-white/5 border-white/10 text-white hover:bg-white/10"
            }`}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          >
            <span>{isFavorite ? "❤️" : "🤍"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;