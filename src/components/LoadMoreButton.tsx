import React from 'react';
import { ChevronDown } from 'lucide-react';

interface LoadMoreButtonProps {
  onLoadMore: () => void;
  loading: boolean;
  hasMore: boolean;
}

const LoadMoreButton: React.FC<LoadMoreButtonProps> = ({ onLoadMore, loading, hasMore }) => {
  if (!hasMore) return null;

  return (
    <div className="text-center mt-8">
      <button
        onClick={onLoadMore}
        disabled={loading}
        className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center space-x-2 mx-auto disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            <span>Loading...</span>
          </>
        ) : (
          <>
            <span>Load More Movies</span>
            <ChevronDown className="w-5 h-5" />
          </>
        )}
      </button>
    </div>
  );
};

export default LoadMoreButton;