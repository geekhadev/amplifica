import { router } from '@inertiajs/react';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
import { useTable } from '../table.context';

export default function Order({ keyName, children, order = false }) {
  const { search, sortField, sortDirection, baseUrl } = useTable();

  const handleSort = () => {
    router.get(route(`${baseUrl}.index`), {
      ...route().params,
      sortField: keyName,
      sortDirection: sortDirection === 'asc' ? 'desc' : 'asc',
      search: search || '',
    });
  };

  if (!order) return children;

  const opacity = {
    active: 'opacity-100',
    inactive: 'opacity-30',
  };

  return (
    <span onClick={() => handleSort(keyName)} className="flex cursor-pointer items-center">
      {children}
      <div className="ml-1 flex flex-col gap-0">
        <ChevronUpIcon
          className={`-mb-1 inline-block size-3 ${
            sortField === keyName
              ? sortDirection === 'asc'
                ? opacity.active
                : opacity.inactive
              : opacity.inactive
          }`}
        />
        <ChevronDownIcon
          className={`inline-block size-3 ${
            sortField === keyName
              ? sortDirection === 'desc'
                ? opacity.active
                : opacity.inactive
              : opacity.inactive
          }`}
        />
      </div>
    </span>
  );
}
