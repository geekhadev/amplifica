import { Td, Th } from '@/components/table';
import Paginate from '@/components/table/paginate';
import Search from '@/components/table/search';
import { TableProvider } from '@/components/table/table.context';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head, router } from '@inertiajs/react';
import { Pencil, TrashIcon } from 'lucide-react';
import { useState } from 'react';
import CreateModal from './CreateModal';

const breadcrumbs = [
  {
    title: 'Permisos',
    href: '#',
  },
];

export default function Index({ paginate, filters, modules }) {
  const [itemSelected, setItemSelected] = useState(null);

  const handleDelete = id => {
    router.visit(route('support.permissions.destroy', id), {
      method: 'delete',
    });
  };

  const handleCloseModal = () => {
    setItemSelected(null);
  };

  const params = {
    search: filters.search,
    sortField: filters.sortField,
    sortDirection: filters.sortDirection,
    baseUrl: 'support.permissions',
    itemSelected,
    modules,
  };

  const getFullSlug = permission => {
    if (!permission.module) return permission.slug;
    const systemSlug = permission.module.system?.slug;
    const moduleSlug = permission.module.slug;
    return systemSlug
      ? `${systemSlug}/${moduleSlug}/${permission.slug}`
      : `${moduleSlug}/${permission.slug}`;
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Permisos" />
      <TableProvider value={params}>
        <div className="flex h-full flex-1 flex-col p-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex w-full items-center justify-between gap-2">
              <Search />

              <div className="flex items-center gap-2">
                <CreateModal onClose={handleCloseModal} />
              </div>
            </div>
          </div>

          <div className="h-[calc(100vh-190px)] overflow-y-auto rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <Th order="true" keyName="module.system.name" label="Sistema" />
                  <Th order="true" keyName="module.name" label="Módulo" />
                  <Th order="true" keyName="name" label="Nombre" />
                  <Th order="true" keyName="slug" label="Slug" />
                  <Th size="min" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginate.data.map(permission => (
                  <TableRow key={permission.id}>
                    <Td keyName="module.system.name" label={permission.module?.system?.name} />
                    <Td keyName="module.name" label={permission.module?.name} />
                    <Td keyName="name" label={permission.name} />
                    <Td keyName="slug" label={getFullSlug(permission)} />
                    <Td
                      keyName="actions"
                      label={
                        <div className="flex gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7 cursor-pointer"
                            onClick={() => setItemSelected(permission)}
                          >
                            <Pencil className="size-3" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="icon"
                            className="h-7 w-7 cursor-pointer"
                            onClick={() => handleDelete(permission.id)}
                          >
                            <TrashIcon className="size-3" />
                          </Button>
                        </div>
                      }
                    />
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <Paginate paginate={paginate} />
        </div>
      </TableProvider>
    </AppLayout>
  );
}
