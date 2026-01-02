import Link from 'next/link';
import { Film, Search, Heart } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-slate-950/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <Film className="h-6 w-6 text-emerald-500 transition-transform group-hover:rotate-12" />
          <span className="text-xl font-bold tracking-tight text-white">
            Movie<span className="text-emerald-500">Deck</span>
          </span>
        </Link>

        {/* Search Bar Placeholder (Logic nanti di Tahap 3) */}
        <div className="hidden md:flex flex-1 max-w-md mx-8">
          <div className="relative w-full group">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500" />
            <input
              type="text"
              placeholder="Search movies..."
              className="w-full rounded-full border border-slate-800 bg-slate-900/50 py-2 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-4">
          <Link href="/watchlist" className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-emerald-400 transition-colors">
            <Heart className="h-4 w-4" />
            <span className="hidden sm:inline">Watchlist</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
