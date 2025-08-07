import React, { useState } from 'react';
import { useMovieSearch } from '../hooks/useMovieSearch';
import MovieCard from './MovieCard';

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const { movies, loading } = useMovieSearch(query);

  return (
    <section className="my-10">
      {/* Search Input */}
      <div className="relative max-w-2xl mx-auto">
        <input
          type="text"
          placeholder="Search for movies (e.g., Inception, Batman)..."
          className="w-full p-4 pr-12 rounded-lg bg-gray-900 text-white text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-400 shadow-inner"
          onChange={(e) => setQuery(e.target.value)}
          value={query}
        />
        <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
          🔍
        </span>
      </div>

      {/* Loading Indicator */}
      {loading && (
        <div className="text-center mt-6 text-indigo-400 animate-pulse text-sm">
          Searching for movies...
        </div>
      )}

      {/* Movie Results Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mt-8 px-4 sm:px-0">
        {movies?.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.imdbID} movie={movie} />)
        ) : (
          query && !loading && (
            <p className="col-span-full text-center text-gray-400 mt-8">
              No results found for "<span className="italic">{query}</span>"
            </p>
          )
        )}
      </div>
    </section>
  );
}
