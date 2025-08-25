import Search from '@/components/table/search';
import { useTable } from './table.context';

export const TableFilters = ({ CreateModal }) => {
  const { paginate, filters, handleCloseModal } = useTable();
  return (
    <div className="mb-4 flex items-center justify-between">
      <div className="flex w-full items-center justify-between gap-2">
        {(paginate.data.length > 0 || filters.search != '') && <Search />}

        <div className="flex items-center gap-2">
          {CreateModal && <CreateModal onClose={handleCloseModal} />}
        </div>
      </div>
    </div>
  );
};
