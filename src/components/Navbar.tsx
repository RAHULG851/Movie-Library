import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Film, Bookmark } from 'lucide-react';
import { useWatchlist } from '../hooks/useWatchlist';

const Navbar: React.FC = () => {
  const location = useLocation();
  const { watchlist } = useWatchlist();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="bg-gray-800 shadow-lg border-b border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 text-white hover:text-blue-400 transition-colors">
            <Film className="w-8 h-8" />
            <span className="text-xl font-bold">Movie Library</span>
          </Link>

          <div className="flex items-center space-x-6">
            <Link
              to="/"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive('/') 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              Browse Movies
            </Link>
            <Link
              to="/watchlist"
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-2 ${
                isActive('/watchlist') 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-300 hover:text-white hover:bg-gray-700'
              }`}
            >
              <Bookmark className="w-4 h-4" />
              <span>Watchlist</span>
              {watchlist.length > 0 && (
                <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                  {watchlist.length}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;