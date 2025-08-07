import React, { useContext } from 'react';
import { MovieContext } from '../context/MovieContext';
import MovieCard from './MovieCard';

export default function Watchlist() {
  const { watchlist } = useContext(MovieContext);

  return (
    <section className="mt-12 px-4 sm:px-8">
      <h2 className="text-2xl font-bold text-white mb-6">🎞️ Your Watchlist</h2>

      {/* If no movies are in the watchlist */}
      {watchlist.length === 0 ? (
        <div className="text-center text-gray-400 mt-10">
          <p className="text-lg">You haven’t added any movies yet.</p>
          <p className="text-sm mt-2">Start searching and add your favorites!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {watchlist.map((movie) => (
            <MovieCard key={movie.imdbID} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}
