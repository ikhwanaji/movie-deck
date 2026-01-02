import { cn } from '@/lib/utils';

// Komponen Base Skeleton (Primitive)
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('animate-pulse rounded-md bg-slate-800/50', className)} {...props} />;
}

// Komponen Skeleton Khusus untuk Grid Movie Card
export function MovieGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {/* Generate 10 skeleton cards */}
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="flex flex-col gap-3">
          {/* Poster Skeleton */}
          <Skeleton className="aspect-[2/3] w-full rounded-xl" />
          {/* Title Skeleton */}
          <Skeleton className="h-4 w-3/4" />
          {/* Year Skeleton */}
          <Skeleton className="h-3 w-1/2" />
        </div>
      ))}
    </div>
  );
}

export { Skeleton };
