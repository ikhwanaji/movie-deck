import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/ui/Navbar';
import WatchlistButton from '@/components/features/WatchlistButton'; // Import komponen baru tadi
import { getMovieDetails, getMovieCredits, getMovieVideos } from '@/lib/api';
import { Play, Calendar, Clock, Star, ChevronLeft } from 'lucide-react';

// Tipe untuk Params di Next.js 15 (bersifat Promise)
type Props = {
  params: Promise<{ id: string }>;
};

// 1. FITUR SEO: Generate Metadata Dinamis
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const movie = await getMovieDetails(Number(id));

  return {
    title: `${movie.title} | MovieDeck`,
    description: movie.overview || `Detail film ${movie.title} di MovieDeck.`,
    openGraph: {
      images: movie.backdrop_path ? [`https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`] : [],
    },
  };
}

// 2. SERVER COMPONENT: Fetch Data & Render HTML
export default async function MovieDetailPage({ params }: Props) {
  const { id } = await params;
  const movieId = Number(id);

  // Fetch semua data secara paralel di server (Sangat Cepat)
  const [movie, creditsData, videosData] = await Promise.all([getMovieDetails(movieId), getMovieCredits(movieId), getMovieVideos(movieId)]);

  const cast = creditsData.cast.slice(0, 10);
  const trailer = videosData.results.find((vid) => vid.type === 'Trailer' && vid.site === 'YouTube');

  // Helper formatting (Server Side)
  const formatRuntime = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}h ${m}m`;
  };

  const releaseYear = new Date(movie.release_date).getFullYear();
  const releaseDateFull = new Date(movie.release_date).toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      {/* --- HERO SECTION --- */}
      <div className="relative w-full h-[70vh] md:h-[85vh]">
        {/* Backdrop Image */}
        <div className="absolute inset-0">
          {movie.backdrop_path && <Image src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`} alt={movie.title} fill className="object-cover opacity-50" priority />}
          <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/60 to-transparent" />
          <div className="absolute inset-0 bg-linear-to-r from-slate-950/90 via-slate-950/40 to-transparent" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-end pb-12 md:pb-20">
          <Link href="/" className="absolute top-8 left-4 md:left-0 flex items-center gap-2 text-slate-300 hover:text-white transition-colors bg-black/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <ChevronLeft size={20} /> Back to Browse
          </Link>

          <div className="flex flex-col md:flex-row gap-8 items-end">
            {/* Poster */}
            <div className="hidden md:block w-64 shrink-0 rounded-xl overflow-hidden shadow-2xl shadow-emerald-900/20 border border-white/10 rotate-2">
              {movie.poster_path && <Image src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} width={300} height={450} className="object-cover w-full h-auto" />}
            </div>

            {/* Text Info */}
            <div className="flex-1 space-y-4">
              {movie.tagline && <p className="text-emerald-400 font-medium tracking-wide italic">&quot;{movie.tagline}&quot;</p>}

              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
                {movie.title}
                <span className="text-3xl text-slate-400 font-normal ml-3">({releaseYear})</span>
              </h1>

              {/* Meta Data */}
              <div className="flex flex-wrap items-center gap-4 text-sm md:text-base text-slate-300">
                <div className="flex items-center gap-1 text-white font-bold">
                  <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                  {movie.vote_average.toFixed(1)}
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {formatRuntime(movie.runtime)}
                </div>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {releaseDateFull}
                </div>
              </div>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mt-2">
                {movie.genres.map((g) => (
                  <span key={g.id} className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 border border-white/10 backdrop-blur-sm text-slate-200">
                    {g.name}
                  </span>
                ))}
              </div>

              {/* Overview */}
              <p className="text-slate-300 text-lg leading-relaxed max-w-3xl mt-4 line-clamp-4 md:line-clamp-none">{movie.overview}</p>

              {/* Actions Area */}
              <div className="flex items-center gap-4 pt-6">
                {/* 3. INTERAKTIF: Menggunakan Client Component terpisah */}
                <WatchlistButton movie={movie} />

                {trailer && (
                  <a
                    href={`https://www.youtube.com/watch?v=${trailer.key}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full transition-all backdrop-blur-sm border border-white/10"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Watch Trailer
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* --- CAST SECTION --- */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold mb-6 border-l-4 border-emerald-500 pl-4">Top Cast</h2>

        <div className="flex overflow-x-auto pb-6 gap-4 snap-x hide-scrollbar">
          {cast.map((actor) => (
            <div key={actor.id} className="flex-none w-35 md:w-40 snap-start">
              <div className="relative aspect-2/3 w-full overflow-hidden rounded-lg bg-slate-800 mb-3 group">
                {actor.profile_path ? (
                  <Image src={`https://image.tmdb.org/t/p/w185${actor.profile_path}`} alt={actor.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="160px" />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-500 text-xs">No Image</div>
                )}
              </div>
              <h3 className="font-semibold text-slate-100 truncate">{actor.name}</h3>
              <p className="text-sm text-slate-400 truncate">{actor.character}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="h-20" />
    </div>
  );
}
