import axios from "axios";
import { MovieResponse, GenreResponse } from "../types/movie";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p";

if (!API_KEY) {
  throw new Error(
    "TMDB API key missing! Set VITE_TMDB_API_KEY in your environment variables."
  );
}

const tmdbApi = axios.create({
  baseURL: BASE_URL,
  params: {
    api_key: API_KEY,
  },
});

export const movieApi = {
  getPopularMovies: async (page: number = 1): Promise<MovieResponse> => {
    const response = await tmdbApi.get("/movie/popular", {
      params: { page },
    });
    return response.data;
  },

  searchMovies: async (
    query: string,
    page: number = 1
  ): Promise<MovieResponse> => {
    const response = await tmdbApi.get("/search/movie", {
      params: { query, page },
    });
    return response.data;
  },

  getGenres: async (): Promise<GenreResponse> => {
    const response = await tmdbApi.get("/genre/movie/list");
    return response.data;
  },

  getMovieDetails: async (movieId: number) => {
    const response = await tmdbApi.get(`/movie/${movieId}`);
    return response.data;
  },
};

// Image Helpers
export const getImageUrl = (path: string | null, size: string = "w500"): string => {
  if (!path) return "/placeholder-movie.jpg";
  return `${IMAGE_BASE_URL}/${size}${path}`;
};

export const getBackdropUrl = (path: string | null): string => {
  if (!path) return "/placeholder-backdrop.jpg";
  return `${IMAGE_BASE_URL}/w1280${path}`;
};
