import React, { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';

export default function MovieCard({ movie }) {
  const { watchlist, addToWatchlist, removeFromWatchlist } = useContext(MovieContext);
  const inWatchlist = watchlist.some((item) => item.imdbID === movie.imdbID);

  return (
    <div className="bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all transform hover:-translate-y-1 duration-300">
      <img
        src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x445?text=No+Image'}
        alt={movie.Title}
        className="w-full h-72 object-cover"
      />
      <div className="p-4 space-y-2">
        <h3 className="text-xl font-semibold text-white">{movie.Title}</h3>
        <p className="text-sm text-gray-400">{movie.Year}</p>
        <div>
          {inWatchlist ? (
            <button
              onClick={() => removeFromWatchlist(movie.imdbID)}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded transition-all duration-200"
            >
              Remove from Watchlist
            </button>
          ) : (
            <button
              onClick={() => addToWatchlist(movie)}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded transition-all duration-200"
            >
              Add to Watchlist
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
