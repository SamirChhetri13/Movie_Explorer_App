import axios from "axios";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

// Create axios instance
const tmdbClient = axios.create({
  baseURL: BASE_URL,
});

// Request interceptor to automatically inject API Key as query parameter
tmdbClient.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    api_key: API_KEY,
  };
  return config;
});

export const movieService = {
  // Fetch Trending Movies (Default to weekly trending)
  getTrendingMovies: async (page = 1) => {
    const response = await tmdbClient.get("/trending/movie/week", {
      params: { page },
    });
    return response.data;
  },

  // Fetch Popular Movies
  getPopularMovies: async (page = 1) => {
    const response = await tmdbClient.get("/movie/popular", {
      params: { page },
    });
    return response.data;
  },

  // Fetch Top Rated Movies
  getTopRatedMovies: async (page = 1) => {
    const response = await tmdbClient.get("/movie/top_rated", {
      params: { page },
    });
    return response.data;
  },

  // Fetch Upcoming Movies
  getUpcomingMovies: async (page = 1) => {
    const response = await tmdbClient.get("/movie/upcoming", {
      params: { page },
    });
    return response.data;
  },

  // Search Movies
  searchMovies: async (query, page = 1) => {
    const response = await tmdbClient.get("/search/movie", {
      params: { query, page },
    });
    return response.data;
  },

  // Fetch Detailed Movie Info
  getMovieDetails: async (movieId) => {
    const response = await tmdbClient.get(`/movie/${movieId}`);
    return response.data;
  },

  // Fetch Movie Cast & Crew
  getMovieCredits: async (movieId) => {
    const response = await tmdbClient.get(`/movie/${movieId}/credits`);
    return response.data;
  },

  // Fetch Movie Videos (Trailers, Clips)
  getMovieVideos: async (movieId) => {
    const response = await tmdbClient.get(`/movie/${movieId}/videos`);
    return response.data;
  },

  // Fetch Similar Movies
  getSimilarMovies: async (movieId, page = 1) => {
    const response = await tmdbClient.get(`/movie/${movieId}/similar`, {
      params: { page },
    });
    return response.data;
  },

  // Fetch Genres List
  getGenres: async () => {
    const response = await tmdbClient.get("/genre/movie/list");
    return response.data.genres;
  },
  
  // Image URL Helpers
  getImageUrl: (path, size = "w500") => {
    if (!path) return null;
    return `https://image.tmdb.org/t/p/${size}${path}`;
  },

  getBackdropUrl: (path, size = "original") => {
    if (!path) return null;
    return `https://image.tmdb.org/t/p/${size}${path}`;
  }
};
