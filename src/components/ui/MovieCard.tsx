import Image from 'next/image';
import Link from 'next/link';
import { Movie } from '@/types/movie';
import { Star } from 'lucide-react';

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const imageUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : null; // Fallback jika tidak ada gambar bisa dihandle UI

  const year = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

  return (
    <Link href={`/movie/${movie.id}`} className="group relative block h-full">
      {/* Wrapper Gambar dengan overflow hidden untuk efek zoom */}
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-xl bg-slate-800 shadow-lg transition-all duration-300 group-hover:shadow-emerald-500/20 group-hover:ring-2 group-hover:ring-emerald-500/50">
        {imageUrl ? (
          <Image src={imageUrl} alt={movie.title} fill className="object-cover transition-transform duration-500 group-hover:scale-110" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" />
        ) : (
          <div className="flex h-full items-center justify-center text-slate-500">No Image</div>
        )}

        {/* Overlay Rating (Pocok Kanan Atas) */}
        <div className="absolute right-2 top-2 rounded-md bg-black/60 px-2 py-1 text-xs font-bold text-emerald-400 backdrop-blur-sm flex items-center gap-1">
          <Star className="w-3 h-3 fill-emerald-400" />
          {movie.vote_average.toFixed(1)}
        </div>
      </div>

      {/* Info Film */}
      <div className="mt-3">
        <h3 className="truncate text-base font-medium text-slate-100 transition-colors group-hover:text-emerald-400">{movie.title}</h3>
        <p className="text-sm text-slate-400">{year}</p>
      </div>
    </Link>
  );
}
