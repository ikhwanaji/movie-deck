import Link from 'next/link';
import { Film, Home, MoveLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-950 px-4 text-center">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate-800/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 space-y-8 max-w-lg">
        <div className="relative">
          <h1 className="text-[150px] font-black leading-none text-slate-900 select-none">404</h1>
          <div className="absolute inset-0 flex items-center justify-center">
            <Film className="h-24 w-24 text-emerald-500/20 rotate-12" />
          </div>
        </div>

        <div className="space-y-2 -mt-10">
          <h2 className="text-2xl font-bold text-white">Scene Not Found</h2>
          <p className="text-slate-400 text-lg">Looks like this movie reel went missing. The page you are looking for doesn't exist or has been moved.</p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <Link href="/" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition-all hover:scale-105 shadow-lg shadow-emerald-900/20">
            <Home className="w-4 h-4" />
            Back to Home
          </Link>

          <Link
            href="/" // Opsional: Bisa diarahkan ke history.back() jika pakai router logic
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-slate-700 text-slate-300 font-medium hover:bg-slate-800 transition-all"
          >
            <MoveLeft className="w-4 h-4" />
            Go Back
          </Link>
        </div>
      </div>
    </div>
  );
}
