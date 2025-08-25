import { Link } from '@inertiajs/react';
import { useTable } from './table.context';

export default function Paginate() {
  const { paginate } = useTable();
  if (paginate.data.length === 0) return null;

  return (
    <div className="mt-0 flex items-center justify-between">
      <div className="text-muted-foreground hidden text-xs sm:block">
        Mostrando {paginate.from} a {paginate.to} de {paginate.total} resultados
      </div>
      <div className="flex gap-2">
        {paginate.links.map((link, i) => (
          <Link
            key={i}
            href={link.url ? link.url : '#'}
            className={`rounded-md px-2.5 py-1 text-xs ${
              link.active
                ? 'bg-primary text-primary-foreground'
                : 'bg-background hover:bg-accent text-muted-foreground'
            }`}
            dangerouslySetInnerHTML={{ __html: link.label }}
          />
        ))}
      </div>
    </div>
  );
}
