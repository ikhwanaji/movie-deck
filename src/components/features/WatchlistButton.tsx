"use client";

import { useWatchlistStore } from "@/store/useWatchlist";
import { MovieDetail } from "@/types/movie";
import { Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

interface WatchlistButtonProps {
  movie: MovieDetail;
}

export default function WatchlistButton({ movie }: WatchlistButtonProps) {
  const [mounted, setMounted] = useState(false);
  
  // --- PERBAIKAN REAKTIVITAS DI SINI ---
  // 1. Kita 'select' array datanya agar komponen otomatis re-render saat data berubah
  const watchlist = useWatchlistStore((state) => state.watchlist);
  const watched = useWatchlistStore((state) => state.watched);
  
  // 2. Ambil actions
  const addToWatchlist = useWatchlistStore((state) => state.addToWatchlist);
  // Support untuk versi Kanban (removeFromList) atau versi lama (removeFromWatchlist)
  // Kita casting ke 'any' sebentar untuk keamanan jika Anda belum update ke Kanban
  const store = useWatchlistStore((state) => state as any);
  const removeFromList = store.removeFromList || store.removeFromWatchlist;

  useEffect(() => {
    setMounted(true);
  }, []);

  // 3. Cek status secara REAL-TIME berdasarkan data yang diambil di langkah 1
  const isSaved = 
    watchlist.some((m) => m.id === movie.id) || 
    watched.some((m) => m.id === movie.id);

  const handleToggle = () => {
    if (isSaved) {
      removeFromList(movie.id);
    } else {
      addToWatchlist(movie);
    }
  };

  if (!mounted) {
    return (
      <button disabled className="flex items-center gap-2 px-6 py-3 rounded-full font-bold border border-white/10 bg-white/10 text-white/50">
         <Plus className="w-5 h-5" /> Loading...
      </button>
    );
  }

  return (
    <button
      onClick={handleToggle}
      className={cn(
        "flex items-center gap-2 px-6 py-3 rounded-full font-bold border transition-all hover:scale-105 active:scale-95",
        isSaved 
          ? "bg-transparent border-emerald-500 text-emerald-400 hover:bg-emerald-500/10"
          : "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700 shadow-lg shadow-emerald-900/20"
      )}
    >
      {isSaved ? (
        <>
          <Check className="w-5 h-5" />
          Saved
        </>
      ) : (
        <>
          <Plus className="w-5 h-5" />
          Add to Watchlist
        </>
      )}
    </button>
  );
}