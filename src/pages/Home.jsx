import { useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MovieCard from "../components/MovieCard";
import EmptyState from "../components/EmptyState";

import moviesData from "../data/movies";

function Home() {

  const [searchTerm, setSearchTerm] = useState("");

  const [movies, setMovies] = useState(moviesData);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function toggleFavorite(id) {

    const updatedMovies = movies.map((movie) =>

      movie.id === id
        ? { ...movie, favorite: !movie.favorite }
        : movie
    );

    setMovies(updatedMovies);

  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <Hero />

      <div className="max-w-7xl mx-auto p-8">

        <h2 className="text-3xl font-bold mb-8">
          Trending Movies
        </h2>

        {filteredMovies.length === 0 ? (

          <EmptyState />

        ) : (

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">

            {filteredMovies.map((movie) => (

              <MovieCard
                key={movie.id}
                movie={movie}
                toggleFavorite={toggleFavorite}
              />

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default Home;