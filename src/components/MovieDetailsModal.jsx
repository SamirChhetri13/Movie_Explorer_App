import { useEffect, useRef } from "react";

function MovieDetailsModal({ movie, isOpen, onClose, isFavorite, onToggleFavorite, onShowToast }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
        document.body.style.overflow = "hidden"; // Prevent scrolling behind modal
      }
    } else {
      if (dialog.open) {
        dialog.close();
        document.body.style.overflow = "";
      }
    }
  }, [isOpen]);

  // Fallback for light-dismiss on backdrop click (for browsers not supporting closedby)
  const handleBackdropClick = (event) => {
    const dialog = dialogRef.current;
    if (!dialog || event.target !== dialog) return;

    const rect = dialog.getBoundingClientRect();
    const isClickInside =
      rect.top <= event.clientY &&
      event.clientY <= rect.top + rect.height &&
      rect.left <= event.clientX &&
      event.clientX <= rect.left + rect.width;

    if (!isClickInside) {
      onClose();
    }
  };

  const handleCopyLink = () => {
    const dummyUrl = `${window.location.origin}/movie/${movie.id}`;
    navigator.clipboard.writeText(dummyUrl);
    onShowToast(`Copied shareable link for ${movie.title}!`);
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: movie.title,
        text: movie.synopsis,
        url: window.location.href,
      }).catch(console.error);
    } else {
      handleCopyLink();
    }
  };

  if (!movie) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      className="bg-transparent backdrop:bg-black/80 backdrop:backdrop-blur-sm p-4 outline-none max-w-4xl w-full max-h-[90vh] overflow-y-auto z-50 rounded-2xl animate-scale-up"
      aria-labelledby="modal-title"
    >
      <div className="bg-gray-900 border border-white/10 rounded-2xl overflow-hidden shadow-2xl relative text-white flex flex-col md:flex-row max-h-[85vh]">
        {/* Backdrop Poster Banner (Mobile top, Desktop left) */}
        <div className="relative w-full md:w-5/12 h-64 md:h-auto min-h-[300px] bg-gray-950 flex-shrink-0">
          <img
            src={movie.image}
            alt={`${movie.title} poster`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-gray-900 via-transparent to-transparent opacity-90" />
        </div>

        {/* Content Info Area */}
        <div className="p-6 md:p-8 flex flex-col justify-between flex-grow overflow-y-auto">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-gray-800/80 hover:bg-gray-700 text-white rounded-full p-2.5 transition duration-200 cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>

          <div>
            {/* Title & Metadata */}
            <div className="pr-8">
              <h2 id="modal-title" className="text-3xl font-extrabold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
                {movie.title}
              </h2>
              <div className="flex flex-wrap items-center gap-3 text-sm text-gray-400 mt-2">
                <span className="font-semibold text-emerald-400">★ {movie.rating}</span>
                <span>•</span>
                <span>{movie.year}</span>
                <span>•</span>
                <span className="bg-white/10 px-2 py-0.5 rounded text-xs text-white">{movie.genre}</span>
                <span>•</span>
                <span>{movie.duration}</span>
              </div>
            </div>

            {/* Synopsis */}
            <div className="mt-6">
              <h3 className="text-xs uppercase tracking-wider text-gray-500 font-bold">Synopsis</h3>
              <p className="text-gray-300 mt-2 text-sm leading-relaxed">
                {movie.synopsis}
              </p>
            </div>

            {/* Director & Cast */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="text-xs uppercase tracking-wider text-gray-500 font-bold">Director</h4>
                <p className="text-gray-300 mt-1">{movie.director}</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-wider text-gray-500 font-bold">Starring</h4>
                <p className="text-gray-300 mt-1">{movie.cast ? movie.cast.join(", ") : "N/A"}</p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-3 items-center">
            <button
              onClick={() => {
                onShowToast(`Playing trailer/movie: ${movie.title}...`);
              }}
              className="flex-1 min-w-[140px] py-3 bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-red-900/30 transition-all hover:-translate-y-0.5 cursor-pointer text-center text-sm"
            >
              Play Movie
            </button>

            <button
              onClick={onToggleFavorite}
              className={`px-4 py-3 rounded-xl border font-medium flex items-center gap-2 transition duration-200 cursor-pointer text-sm ${
                isFavorite
                  ? "bg-rose-950/30 border-rose-500/50 text-rose-400 hover:bg-rose-900/30"
                  : "bg-transparent border-white/10 text-white hover:bg-white/5"
              }`}
            >
              <span>{isFavorite ? "❤️" : "🤍"}</span>
              <span>{isFavorite ? "Favorite" : "Add Fav"}</span>
            </button>

            <button
              onClick={handleShare}
              className="px-4 py-3 bg-transparent border border-white/10 text-white hover:bg-white/5 rounded-xl font-medium transition duration-200 cursor-pointer text-sm"
              aria-label="Share movie"
            >
              🔗 Share
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export default MovieDetailsModal;
