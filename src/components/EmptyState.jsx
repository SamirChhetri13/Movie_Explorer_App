function EmptyState() {
  return (
    <div className="py-20 text-center">
      <h2 className="text-3xl font-bold">
        No Movies Found
      </h2>

      <p className="text-gray-400 mt-2">
        Try another movie title.
      </p>
    </div>
  );
}

export default EmptyState;