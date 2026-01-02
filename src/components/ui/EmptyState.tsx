import { SearchX, FileQuestion } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: () => void;
  actionLabel?: string;
  className?: string;
}

export default function EmptyState({ title = 'No data found', description = "Try adjusting your search or filters to find what you're looking for.", action, actionLabel = 'Clear Search', className }: EmptyStateProps) {
  return (
    <div className={cn('flex flex-col items-center justify-center py-16 px-4 text-center animate-in fade-in zoom-in-95 duration-300', className)}>
      {/* Icon Wrapper dengan efek glow halus */}
      <div className="relative mb-6 group">
        <div className="absolute inset-0 bg-emerald-500/20 rounded-full blur-xl group-hover:bg-emerald-500/30 transition-all duration-500" />
        <div className="relative bg-slate-900 p-6 rounded-full border border-slate-800 shadow-xl">
          <SearchX className="h-10 w-10 text-slate-500 group-hover:text-emerald-400 transition-colors duration-300" />
        </div>
      </div>

      {/* Text Content */}
      <h3 className="text-xl font-bold text-slate-200 mb-2">{title}</h3>
      <p className="text-slate-500 max-w-md mb-8 leading-relaxed">{description}</p>

      {/* Optional Action Button */}
      {action && (
        <button onClick={action} className="px-6 py-2.5 rounded-full bg-slate-800 text-slate-300 font-medium hover:bg-slate-700 hover:text-white border border-slate-700 transition-all active:scale-95">
          {actionLabel}
        </button>
      )}
    </div>
  );
}
