'use client';

import { useState, useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import MovieCard from '@/components/ui/MovieCard';
import EmptyState from '@/components/ui/EmptyState';
import { MovieGridSkeleton } from '@/components/ui/LoadingSkeleton';
import { getTrendingMovies, searchMovies } from '@/lib/api';
import { Movie } from '@/types/movie';
import { Search, Clapperboard } from 'lucide-react';

export default function Home() {
  // State Management
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Logic: Fetching Data dengan Debounce
  // React Compiler akan otomatis mengoptimasi effect ini
  useEffect(() => {
    const fetchMovies = async () => {
      setIsLoading(true);
      try {
        let data;

        // Jika ada search query, gunakan endpoint search
        // Jika kosong, kembalikan ke trending
        if (searchQuery.trim().length > 0) {
          data = await searchMovies(searchQuery);
        } else {
          data = await getTrendingMovies();
        }

        setMovies(data.results);
      } catch (error) {
        console.error('Failed to fetch movies:', error);
        setMovies([]);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce sederhana: Tunggu 500ms setelah user berhenti mengetik
    const timeoutId = setTimeout(() => {
      fetchMovies();
    }, 500);

    // Cleanup function untuk membatalkan timeout sebelumnya jika user mengetik lagi
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        {/* Hero & Search Section */}
        <section className="mb-10 flex flex-col items-center text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-white to-slate-400">
            Discover Your Next <br />
            <span className="text-emerald-500">Favorite Movie</span>
          </h1>

          <p className="text-slate-400 max-w-2xl text-lg">Explore thousands of movies, create your watchlist, and enjoy the immersive experience of MovieDeck.</p>

          {/* Functional Search Input */}
          <div className="relative w-full max-w-xl group">
            <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
              <Search className="h-5 w-5 text-slate-500 group-focus-within:text-emerald-500 transition-colors" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for movies (e.g., Avatar, Inception)..."
              className="block w-full p-4 pl-12 text-sm text-slate-100 bg-slate-900/80 border border-slate-800 rounded-full focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:outline-none transition-all placeholder-slate-500 shadow-xl"
            />
          </div>
        </section>

        {/* Content Section */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Clapperboard className="text-emerald-500" />
            <h2 className="text-2xl font-bold">{searchQuery ? `Search Results: "${searchQuery}"` : 'Trending Now'}</h2>
          </div>

          {/* Conditional Rendering */}
          {isLoading ? (
            <MovieGridSkeleton />
          ) : movies.length > 0 ? (
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
              {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <EmptyState
              title={`No results found for "${searchQuery}"`}
              description="We couldn't find any movies matching your search. Try using different keywords or check for typos."
              action={() => setSearchQuery('')} // Fitur reset pencarian
              actionLabel="Clear Search"
            />
          )}
        </section>
      </main>
    </div>
  );
}
