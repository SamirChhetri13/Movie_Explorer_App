function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation(); // Avoid opening details modal when adding to favorites
        onToggle();
      }}
      className={`text-xl transition-all duration-300 transform active:scale-95 rounded-full p-2 bg-gray-950/40 hover:bg-gray-950/70 backdrop-blur-md cursor-pointer ${
        isFavorite ? "text-rose-500 scale-110" : "text-gray-400 hover:text-white"
      }`}
      aria-label={isFavorite ? "Remove from Favorites" : "Add to Favorites"}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill={isFavorite ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-5 h-5 transition-transform duration-200"
      >
        <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
      </svg>
    </button>
  );
}

export default FavoriteButton;