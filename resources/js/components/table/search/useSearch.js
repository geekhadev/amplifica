import { useTable } from '@/components/table/table.context';
import { router } from '@inertiajs/react';
import debounce from 'lodash/debounce';
import { useCallback, useState } from 'react';

const useSearch = () => {
  const { search: initialValue, baseUrl, sortField, sortDirection } = useTable();
  const [search, setSearch] = useState(initialValue);

  const debouncedSearch = useCallback(
    debounce(value => {
      router.get(
        route(`${baseUrl}.index`),
        {
          ...route().params,
          search: value,
          sortField: sortField || 'name',
          sortDirection: sortDirection || 'asc',
        },
        { preserveState: true, preserveScroll: true }
      );
    }, 300),
    []
  );

  const handleSearch = value => {
    setSearch(value);
    debouncedSearch(value);
  };

  return { search, handleSearch };
};

export default useSearch;
