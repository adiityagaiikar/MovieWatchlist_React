import React from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import Watchlist from './components/Watchlist';
import { MovieProvider } from './context/MovieContext';

export default function App() {
  return (
    <MovieProvider>
      <div className="min-h-screen bg-gray-900 text-white">
        <Header />
        <main className="container mx-auto p-4">
          <SearchBar />
          <Watchlist />
        </main>
      </div>
    </MovieProvider>
  );
}
