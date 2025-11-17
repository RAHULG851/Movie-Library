import { useState, useEffect } from 'react';
import { Movie } from '../types/movie';

const WATCHLIST_KEY = 'movie-watchlist';

export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<Movie[]>([]);

  useEffect(() => {
    const savedWatchlist = localStorage.getItem(WATCHLIST_KEY);
    if (savedWatchlist) {
      try {
        setWatchlist(JSON.parse(savedWatchlist));
      } catch (error) {
        console.error('Error parsing watchlist from localStorage:', error);
        localStorage.removeItem(WATCHLIST_KEY);
      }
    }
  }, []);

  const saveToStorage = (newWatchlist: Movie[]) => {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(newWatchlist));
    setWatchlist(newWatchlist);
  };

  const addToWatchlist = (movie: Movie) => {
    const isAlreadyInWatchlist = watchlist.some(item => item.id === movie.id);
    if (!isAlreadyInWatchlist) {
      const newWatchlist = [...watchlist, movie];
      saveToStorage(newWatchlist);
    }
  };

  const removeFromWatchlist = (movieId: number) => {
    const newWatchlist = watchlist.filter(movie => movie.id !== movieId);
    saveToStorage(newWatchlist);
  };

  const isInWatchlist = (movieId: number): boolean => {
    return watchlist.some(movie => movie.id === movieId);
  };

  return {
    watchlist,
    addToWatchlist,
    removeFromWatchlist,
    isInWatchlist,
  };
};