import { router } from '@inertiajs/react';
import { useState } from 'react';

export const useIndex = ({ CONFIG, paginate, filters }) => {
  const [itemSelected, setItemSelected] = useState(null);

  const handleDelete = id => {
    router.visit(route(CONFIG.routes.delete, id), {
      method: 'delete',
    });
  };

  const handleCloseModal = () => {
    setItemSelected(null);
  };

  const params = {
    CONFIG,
    paginate,
    filters,
    search: filters.search,
    sortField: filters.sortField,
    sortDirection: filters.sortDirection,
    baseUrl: CONFIG.routes.index,
    itemSelected,
    setItemSelected,
    handleDelete,
    handleCloseModal,
  };

  return { params };
};
