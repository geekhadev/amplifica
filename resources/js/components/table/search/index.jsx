import { Input } from '@/components/ui/input';
import { X } from 'lucide-react';
import useSearch from './useSearch';

export default function Search() {
  const { search, handleSearch } = useSearch();

  const handleReset = () => {
    handleSearch('');
  };

  return (
    <div className="flex items-center gap-3">
      <div className="relative w-full">
        <Input
          placeholder="Buscar ..."
          value={search || ''}
          onChange={e => handleSearch(e.target.value)}
          className="pr-8"
        />
        {search && (
          <button
            onClick={handleReset}
            className="absolute top-1/2 right-2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </div>
  );
}
