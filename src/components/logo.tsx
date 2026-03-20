import { Library } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-3 text-primary", className)}>
      <Library className="h-8 w-8" />
      <span className="text-2xl font-bold tracking-tight">Metro Library</span>
    </div>
  );
}
