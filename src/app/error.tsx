'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCcw } from 'lucide-react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Log error ke layanan pelaporan error (misal: Sentry)
    console.error('MovieDeck Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-slate-950 px-4 text-center">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 space-y-6 max-w-md">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-500/10 ring-1 ring-red-500/20">
          <AlertCircle className="h-10 w-10 text-red-500" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tighter text-white">Something went wrong!</h1>
          <p className="text-slate-400">
            We encountered an unexpected error while processing your request.
            <br />
            <span className="text-xs text-slate-600 font-mono mt-2 block">Error code: {error.digest || 'Unknown'}</span>
          </p>
        </div>

        <button
          onClick={
            // Mencoba me-render ulang segmen yang error
            () => reset()
          }
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-100 text-slate-900 font-bold hover:bg-slate-200 transition-all hover:scale-105 active:scale-95"
        >
          <RefreshCcw className="w-4 h-4" />
          Try Again
        </button>
      </div>
    </div>
  );
}
