import React from "react";
import { useMovieContext } from "../context/MovieContext";

const WatchedList = () => {
  const { watched, removeFromWatched } = useMovieContext();

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold text-white mb-6">✅ Watched Movies</h2>

      {/* No movies message */}
      {watched.length === 0 && (
        <p className="text-gray-400 text-center mt-10">
          You haven’t marked any movies as watched yet.
        </p>
      )}

      {/* Watched Movie Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {watched.map((movie) => (
          <div
            key={movie.imdbID}
            className="bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-xl shadow-md overflow-hidden transform hover:-translate-y-1 transition duration-300"
          >
            <img
              src={movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x445?text=No+Image"}
              alt={movie.Title}
              className="h-60 w-full object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-white truncate">{movie.Title}</h3>
              <button
                onClick={() => removeFromWatched(movie.imdbID)}
                className="mt-3 w-full bg-red-600 hover:bg-red-700 text-white text-sm font-medium py-2 rounded transition"
              >
                Remove from Watched
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WatchedList;
