import { BookCopy } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-primary", className)}>
      <BookCopy className="h-8 w-8" />
      <span className="text-2xl font-bold tracking-tight">NEULibraryConnect</span>
    </div>
  );
}
