function FavoriteButton({ isFavorite, onToggle }) {
  return (
    <button
      onClick={onToggle}
      className="text-2xl transition hover:scale-125"
    >
      {isFavorite ? "❤️" : "🤍"}
    </button>
  );
}

export default FavoriteButton;