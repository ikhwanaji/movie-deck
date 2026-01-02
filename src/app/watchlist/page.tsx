'use client';

import dynamic from 'next/dynamic';
import Navbar from '@/components/ui/Navbar';
import { KanbanSquare } from 'lucide-react';

// Dynamic Import agar DnD hanya berjalan di Client Side
const WatchlistBoard = dynamic(
  () => import('@/components/features/WatchlistBoard'),
  { ssr: false } // Matikan Server Side Rendering untuk komponen ini
);

export default function WatchlistPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-3 bg-emerald-500/10 rounded-full">
            <KanbanSquare className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">My Watchlist Board</h1>
            <p className="text-slate-400 text-sm mt-1">Drag movies to organize your queue and track what you've watched.</p>
          </div>
        </div>

        {/* Render Kanban Board */}
        <div className="min-h-150">
          <WatchlistBoard />
        </div>
      </main>
    </div>
  );
}
