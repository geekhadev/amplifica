import { Button } from '@/components/ui/button';
import { Pencil, TrashIcon } from 'lucide-react';
import { useTable } from './table.context';

export const Actions = ({ row }) => {
  const { setItemSelected, handleDelete } = useTable();
  return (
    <div className="flex gap-1">
      <Button
        variant="outline"
        size="icon"
        className="h-7 w-7 cursor-pointer"
        onClick={() => setItemSelected(row)}
      >
        <Pencil className="size-3" />
      </Button>
      <Button
        variant="destructive"
        size="icon"
        className="h-7 w-7 cursor-pointer"
        onClick={() => handleDelete(row.id)}
      >
        <TrashIcon className="size-3" />
      </Button>
    </div>
  );
};
