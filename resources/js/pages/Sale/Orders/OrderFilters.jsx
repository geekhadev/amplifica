import { useTable } from '@/components/table/table.context';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { X } from 'lucide-react';

export const OrderFilters = ({ statuses, channels, CreateModal }) => {
  const { filters, setFilters, handleCloseModal } = useTable();

  const clearFilters = () => {
    setFilters({
      search: '',
      status: 'all',
      channel: 'all',
      sortField: filters.sortField,
      sortDirection: filters.sortDirection,
    });
  };

  const hasActiveFilters =
    (filters.status && filters.status !== 'all') || (filters.channel && filters.channel !== 'all');

  return (
    <div className="mb-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {statuses && (
            <Select
              value={filters.status || 'all'}
              onValueChange={value =>
                setFilters({ ...filters, status: value === 'all' ? '' : value })
              }
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                {Object.entries(statuses).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {channels && Object.keys(channels).length > 0 && (
            <Select
              value={filters.channel || 'all'}
              onValueChange={value =>
                setFilters({ ...filters, channel: value === 'all' ? '' : value })
              }
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filtrar por canal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los canales</SelectItem>
                {Object.entries(channels).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}

          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="flex items-center gap-1"
            >
              <X className="h-4 w-4" />
              Limpiar filtros
            </Button>
          )}
        </div>

        <div className="flex items-center gap-2">
          {CreateModal && <CreateModal onClose={handleCloseModal} />}
        </div>
      </div>
    </div>
  );
};
