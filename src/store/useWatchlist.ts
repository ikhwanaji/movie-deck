import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Movie, MovieDetail } from '@/types/movie';

type WatchlistMovie = Movie | MovieDetail;

interface WatchlistState {
  watchlist: WatchlistMovie[]; // Kolom "To Watch"
  watched: WatchlistMovie[];   // Kolom "Already Watched"
  
  // Actions Dasar
  addToWatchlist: (movie: WatchlistMovie) => void;
  removeFromList: (id: number) => void;
  isInWatchlist: (id: number) => boolean;

  // Actions Khusus Drag & Drop (State Setter)
  setWatchlist: (movies: WatchlistMovie[]) => void;
  setWatched: (movies: WatchlistMovie[]) => void;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      watchlist: [],
      watched: [],

      addToWatchlist: (movie) => {
        const { watchlist, watched } = get();
        // Cek duplikasi di kedua list
        const existsInWatchlist = watchlist.some((m) => m.id === movie.id);
        const existsInWatched = watched.some((m) => m.id === movie.id);

        if (!existsInWatchlist && !existsInWatched) {
          set({ watchlist: [movie, ...watchlist] }); // Tambah ke depan
        }
      },

      removeFromList: (id) => {
        set((state) => ({
          watchlist: state.watchlist.filter((m) => m.id !== id),
          watched: state.watched.filter((m) => m.id !== id),
        }));
      },

      isInWatchlist: (id) => {
        const { watchlist, watched } = get();
        return watchlist.some((m) => m.id === id) || watched.some((m) => m.id === id);
      },

      // Digunakan saat onDragEnd
      setWatchlist: (movies) => set({ watchlist: movies }),
      setWatched: (movies) => set({ watched: movies }),
    }),
    {
      name: 'moviedeck-kanban-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);