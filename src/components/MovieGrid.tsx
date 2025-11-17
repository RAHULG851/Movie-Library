import React from 'react';
import { Movie } from '../types/movie';
import MovieCard from './MovieCard';

interface MovieGridProps {
  movies: Movie[];
  loading: boolean;
  showRemoveButton?: boolean;
}

const MovieGrid: React.FC<MovieGridProps> = ({ movies, loading, showRemoveButton = false }) => {

  // Remove duplicate movies based on TMDB ID
  const uniqueMovies = React.useMemo(() => {
    return Array.from(new Map(movies.map(m => [m.id, m])).values());
  }, [movies]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {Array.from({ length: 20 }).map((_, index) => (
          <div key={index} className="bg-gray-800 rounded-xl overflow-hidden animate-pulse">
            <div className="aspect-[2/3] bg-gray-700"></div>
            <div className="p-4">
              <div className="h-6 bg-gray-700 rounded mb-2"></div>
              <div className="h-4 bg-gray-700 rounded mb-2 w-3/4"></div>
              <div className="h-3 bg-gray-700 rounded mb-1"></div>
              <div className="h-3 bg-gray-700 rounded mb-1"></div>
              <div className="h-3 bg-gray-700 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (uniqueMovies.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-4">No movies found</div>
        <p className="text-gray-500">Try searching for a different movie title.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
      {uniqueMovies.map((movie, index) => (
        <MovieCard
          key={`${movie.id}-${index}`}
          movie={movie}
          showRemoveButton={showRemoveButton}
        />
      ))}
    </div>
  );
};

export default MovieGrid;
