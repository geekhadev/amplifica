import { Database } from 'lucide-react';
export default function Empty({ message = 'No hay datos disponibles.', children }) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-2">
      <Database className="text-muted-foreground size-8 opacity-50" />
      {message && !children ? (
        <div className="text-muted-foreground max-w-md text-center text-sm text-balance">
          {message}
        </div>
      ) : null}
      {children}
    </div>
  );
}
