function EmptyState({
  title = "No Movies Found",
  message = "Try adjusting your filters or searching for something else.",
  onResetFilters,
}) {
  return (
    <div className="py-24 text-center max-w-md mx-auto flex flex-col items-center gap-4 animate-fade-in">
      <div className="text-6xl select-none">🎬</div>
      <h2 className="text-2xl font-bold tracking-tight text-white mt-2">
        {title}
      </h2>
      <p className="text-gray-400 text-sm leading-relaxed">
        {message}
      </p>
      {onResetFilters && (
        <button
          onClick={onResetFilters}
          className="mt-4 px-5 py-2.5 bg-white/5 hover:bg-white/10 text-white rounded-xl border border-white/10 text-sm font-semibold tracking-wide transition cursor-pointer"
        >
          Reset Filters
        </button>
      )}
    </div>
  );
}

export default EmptyState;