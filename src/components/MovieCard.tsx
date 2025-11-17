import React, { useState } from 'react';
import { Star, Calendar, Plus, Check, Trash2, Film } from 'lucide-react';
import { Movie } from '../types/movie';
import { getImageUrl } from '../services/tmdbApi';
import { useWatchlist } from '../hooks/useWatchlist';


interface MovieCardProps {
  movie: Movie;
  showRemoveButton?: boolean;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, showRemoveButton = false }) => {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  
  const inWatchlist = isInWatchlist(movie.id);
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

  const handleWatchlistAction = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (showRemoveButton || inWatchlist) {
      removeFromWatchlist(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 group">
      <div className="relative aspect-[2/3] bg-gray-700">
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}
        
        {!imageError ? (
          <img
            src={getImageUrl(movie.poster_path)}
            alt={movie.title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-700">
            <div className="text-center text-gray-400">
              <Film className="w-12 h-12 mx-auto mb-2" />
              <p className="text-sm">No Image</p>
            </div>
          </div>
        )}

        {/* Overlay with action button */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center">
          <button
            onClick={handleWatchlistAction}
            className={`opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100 px-4 py-2 rounded-lg font-medium flex items-center space-x-2 ${
              showRemoveButton || inWatchlist
                ? 'bg-red-600 hover:bg-red-700 text-white'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            }`}
          >
            {showRemoveButton || inWatchlist ? (
              <>
                <Trash2 className="w-4 h-4" />
                <span>Remove</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                <span>Add to Watchlist</span>
              </>
            )}
          </button>
        </div>

        {/* Watchlist indicator */}
        {inWatchlist && !showRemoveButton && (
          <div className="absolute top-2 right-2 bg-green-600 rounded-full p-1">
            <Check className="w-4 h-4 text-white" />
          </div>
        )}
      </div>

      <div className="p-4">
        <h3 className="text-white font-bold text-lg mb-2 line-clamp-2 leading-tight">
          {movie.title}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-gray-400 mb-3">
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{releaseYear}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-500" />
            <span>{movie.vote_average.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm line-clamp-3 leading-relaxed">
          {movie.overview || 'No description available.'}
        </p>
      </div>
    </div>
  );
};

export default MovieCard;