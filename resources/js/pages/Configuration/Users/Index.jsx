import { Td, Th } from '@/components/table';
import { Actions } from '@/components/table/actions';
import Paginate from '@/components/table/paginate';
import { TableFilters } from '@/components/table/table-filters';
import { TableProvider } from '@/components/table/table.context';
import { useIndex } from '@/components/table/useIndex';
import { Table, TableBody, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import CreateModal from './CreateModal';

const CONFIG = {
  breadcrumbs: [
    {
      title: 'Usuarios',
      href: '#',
    },
  ],
  routes: {
    index: 'configuration.users',
    delete: 'configuration.users.destroy',
  },
};

export default function Index({ paginate, filters }) {
  const { params } = useIndex({ CONFIG, paginate, filters });

  return (
    <AppLayout breadcrumbs={CONFIG.breadcrumbs}>
      <Head title="Usuarios" />
      <TableProvider value={params}>
        <div className="flex h-full flex-1 flex-col p-4">
          <TableFilters CreateModal={CreateModal} />

          <div className="h-[calc(100vh-190px)] overflow-y-auto rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <Th order="true" keyName="name" label="Nombre" />
                  <Th order="true" keyName="email" label="Email" />
                  <Th order="true" keyName="user_type" label="Tipo" />
                  <Th size="min" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginate.data.map(user => (
                  <TableRow key={user.id}>
                    <Td keyName="name" label={user.name} />
                    <Td keyName="email" label={user.email} />
                    <Td keyName="user_type" label={user.user_type} />
                    <Td keyName="actions" label={<Actions row={user} />} />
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
