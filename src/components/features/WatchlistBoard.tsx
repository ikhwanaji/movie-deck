"use client";

import { DragDropContext, Draggable, DropResult } from "@hello-pangea/dnd";
import { useWatchlistStore } from "@/store/useWatchlist";
import { StrictModeDroppable } from "@/components/ui/StrictModeDroppable";
import Image from "next/image";
import { Clock, CheckCircle2, GripVertical, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function WatchlistBoard() {
  const { watchlist, watched, setWatchlist, setWatched, removeFromList } = useWatchlistStore();

  // --- LOGIKA DRAG & DROP ---
  const onDragEnd = (result: DropResult) => {
    const { source, destination } = result;

    // 1. Jika didrop di luar area atau posisi tidak berubah
    if (!destination) return;
    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    // Helper untuk mengambil array berdasarkan ID kolom
    const getList = (id: string) => (id === "watchlist" ? watchlist : watched);
    const setList = (id: string, list: any[]) =>
      id === "watchlist" ? setWatchlist(list) : setWatched(list);

    // 2. Logika Pindah Item
    const sourceList = Array.from(getList(source.droppableId));
    const destList = source.droppableId === destination.droppableId
        ? sourceList // Jika kolom sama, gunakan referensi yg sama
        : Array.from(getList(destination.droppableId)); // Jika beda, ambil array tujuan

    // Ambil item yang dipindahkan
    const [movedItem] = sourceList.splice(source.index, 1);

    // Masukkan ke posisi baru
    destList.splice(destination.index, 0, movedItem);

    // 3. Simpan ke Store
    if (source.droppableId === destination.droppableId) {
      // Reordering dalam satu kolom
      setList(source.droppableId, sourceList);
    } else {
      // Pindah antar kolom
      setList(source.droppableId, sourceList);
      setList(destination.droppableId, destList);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full items-start">
        
        {/* KOLOM 1: TO WATCH */}
        <BoardColumn 
          id="watchlist" 
          title="To Watch" 
          items={watchlist} 
          icon={<Clock className="w-5 h-5 text-yellow-500" />}
          description="Movies you plan to watch"
        />

        {/* KOLOM 2: WATCHED */}
        <BoardColumn 
          id="watched" 
          title="Already Watched" 
          items={watched} 
          icon={<CheckCircle2 className="w-5 h-5 text-emerald-500" />}
          description="Your watch history"
        />

      </div>
    </DragDropContext>
  );

  // --- SUB-KOMPONEN KOLOM ---
  function BoardColumn({ id, title, items, icon, description }: any) {
    return (
      <div className="bg-slate-900/50 rounded-2xl p-4 border border-slate-800 flex flex-col h-full min-h-125">
        {/* Header Kolom */}
        <div className="flex items-center justify-between mb-4 px-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-slate-800 rounded-lg">{icon}</div>
            <div>
              <h2 className="font-bold text-lg text-slate-100">{title}</h2>
              <p className="text-xs text-slate-500">{description}</p>
            </div>
          </div>
          <span className="bg-slate-800 text-slate-300 text-xs font-bold px-2 py-1 rounded-full">
            {items.length}
          </span>
        </div>

        {/* Area Drop */}
        <StrictModeDroppable droppableId={id}>
          {(provided, snapshot) => (
            <div
              {...provided.droppableProps}
              ref={provided.innerRef}
              className={cn(
                "flex-1 space-y-3 transition-colors rounded-xl p-2",
                snapshot.isDraggingOver ? "bg-slate-800/50 border-2 border-dashed border-emerald-500/20" : ""
              )}
            >
              {items.map((movie: any, index: number) => (
                <Draggable key={movie.id} draggableId={String(movie.id)} index={index}>
                  {(provided, snapshot) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      {...provided.dragHandleProps}
                      style={{ ...provided.draggableProps.style }} // Wajib untuk posisi DnD
                      className={cn(
                        "group relative flex items-center gap-3 bg-slate-800 p-3 rounded-xl border border-slate-700 shadow-sm transition-all hover:border-emerald-500/50",
                        snapshot.isDragging ? "shadow-2xl shadow-emerald-500/20 rotate-2 scale-105 z-50 bg-slate-700" : ""
                      )}
                    >
                      {/* Drag Handle Icon */}
                      <GripVertical className="text-slate-600 cursor-grab active:cursor-grabbing w-5 h-5 shrink-0" />

                      {/* Thumbnail */}
                      <div className="relative w-12 h-16 shrink-0 rounded-md overflow-hidden bg-slate-900">
                        {movie.poster_path && (
                          <Image
                            src={`https://image.tmdb.org/t/p/w200${movie.poster_path}`}
                            alt={movie.title}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        )}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-slate-200 truncate text-sm">
                          {movie.title}
                        </h3>
                        <p className="text-xs text-slate-500">
                           {new Date(movie.release_date).getFullYear()} • ⭐ {movie.vote_average.toFixed(1)}
                        </p>
                      </div>

                      {/* Delete Button (Muncul saat hover) */}
                      <button
                        onClick={() => removeFromList(movie.id)}
                        className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-red-500 transition-opacity"
                        title="Remove"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </Draggable>
              ))}
              {provided.placeholder}
            </div>
          )}
        </StrictModeDroppable>
      </div>
    );
  }
}