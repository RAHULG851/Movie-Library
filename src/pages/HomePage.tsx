import React, { useState, useEffect } from 'react';
import { movieApi } from '../services/tmdbApi';
import { Movie } from '../types/movie';
import SearchBar from '../components/SearchBar';
import MovieGrid from '../components/MovieGrid';
import LoadMoreButton from '../components/LoadMoreButton';

const HomePage: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState<string | null>(null);

  const fetchMovies = async (query: string = '', page: number = 1, append: boolean = false) => {
    setLoading(true);
    setError(null);

    try {
      const response = query 
        ? await movieApi.searchMovies(query, page)
        : await movieApi.getPopularMovies(page);

      if (append) {
        setMovies(prev => [...prev, ...response.results]);
      } else {
        setMovies(response.results);
      }
      
      setTotalPages(response.total_pages);
      setCurrentPage(page);
    } catch (err) {
      console.error('Error fetching movies:', err);
      setError('Failed to fetch movies. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
    fetchMovies(query, 1, false);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setCurrentPage(1);
    fetchMovies('', 1, false);
  };

  const handleLoadMore = () => {
    const nextPage = currentPage + 1;
    fetchMovies(searchQuery, nextPage, true);
  };

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
          {searchQuery ? `Search Results for "${searchQuery}"` : 'Popular Movies'}
        </h1>
        <p className="text-gray-400 text-lg">
          {searchQuery 
            ? 'Find your next favorite movie' 
            : 'Discover trending movies and add them to your watchlist'
          }
        </p>
      </div>

      <SearchBar 
        onSearch={handleSearch}
        onClear={handleClearSearch}
        loading={loading}
        initialValue={searchQuery}
      />

      {error && (
        <div className="bg-red-900/50 border border-red-700 rounded-lg p-4 mb-6 text-center">
          <p className="text-red-300">{error}</p>
          <button
            onClick={() => fetchMovies(searchQuery, 1, false)}
            className="mt-2 text-red-400 hover:text-red-300 underline"
          >
            Try Again
          </button>
        </div>
      )}

      <MovieGrid movies={movies} loading={loading && currentPage === 1} />

      <LoadMoreButton
        onLoadMore={handleLoadMore}
        loading={loading && currentPage > 1}
        hasMore={currentPage < totalPages}
      />
    </div>
  );
};

export default HomePage;