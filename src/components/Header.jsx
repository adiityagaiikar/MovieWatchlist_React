import React from 'react';
import { FilmIcon } from '@heroicons/react/24/solid'; 

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-indigo-800 via-purple-800 to-pink-800 shadow-md p-5">
      <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        
        <div className="flex items-center gap-3">
          <FilmIcon className="w-7 h-7 text-yellow-400" />
          <h1 className="text-3xl font-bold text-white tracking-wide">
            Movie Watchlist
          </h1>
        </div>

        
        <span className="text-sm text-gray-200 italic text-center sm:text-right">
          Built by <span className="text-blue-300">Aditya Gaikar</span><span className="text-cyan-300"></span>
        </span>
      </div>
    </header>
  );
}
