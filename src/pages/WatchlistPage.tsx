import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Plus } from 'lucide-react';
import { useWatchlist } from '../hooks/useWatchlist';
import MovieGrid from '../components/MovieGrid';

const WatchlistPage: React.FC = () => {
  const { watchlist } = useWatchlist();

  return (
    <div>
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <Bookmark className="w-8 h-8 text-blue-500" />
          <h1 className="text-4xl md:text-5xl font-bold text-white">My Watchlist</h1>
        </div>
        <p className="text-gray-400 text-lg">
          {watchlist.length > 0 
            ? `You have ${watchlist.length} movie${watchlist.length === 1 ? '' : 's'} in your watchlist`
            : 'Your personal collection of movies to watch'
          }
        </p>
      </div>

      {watchlist.length === 0 ? (
        <div className="text-center py-16">
          <div className="bg-gray-800 rounded-2xl p-12 max-w-md mx-auto">
            <Bookmark className="w-16 h-16 text-gray-600 mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-white mb-4">Your watchlist is empty</h3>
            <p className="text-gray-400 mb-6">
              Start building your collection by adding movies you want to watch later.
            </p>
            <Link
              to="/"
              className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
            >
              <Plus className="w-5 h-5" />
              <span>Browse Movies</span>
            </Link>
          </div>
        </div>
      ) : (
        <MovieGrid movies={watchlist} loading={false} showRemoveButton={true} />
      )}
    </div>
  );
};

export default WatchlistPage;