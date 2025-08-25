import ChannelStatusIndicators from '@/components/channel-status-indicators';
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
      title: 'Empresas',
      href: '#',
    },
  ],
  routes: {
    index: 'configuration.companies',
    delete: 'configuration.companies.destroy',
  },
};

export default function Index({ paginate, filters }) {
  const { params } = useIndex({ CONFIG, paginate, filters });

  return (
    <AppLayout breadcrumbs={CONFIG.breadcrumbs}>
      <Head title="Empresas" />
      <TableProvider value={params}>
        <div className="flex h-full flex-1 flex-col p-4">
          <TableFilters CreateModal={CreateModal} />

          <div className="h-[calc(100vh-190px)] overflow-y-auto rounded-md">
            <Table>
              <TableHeader>
                <TableRow>
                  <Th order="true" keyName="name" label="Nombre" />
                  <Th order="true" keyName="owner.name" label="Propietario" />
                  <Th label="Canales" />
                  <Th size="min" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginate.data.map(company => (
                  <TableRow key={company.id}>
                    <Td keyName="name" label={company.name} />
                    <Td keyName="owner.name" label={company.owner?.name} />
                    <Td
                      keyName="channels"
                      label={<ChannelStatusIndicators channels={company.channels || []} />}
                    />
                    <Td keyName="actions" label={<Actions row={company} />} />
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
