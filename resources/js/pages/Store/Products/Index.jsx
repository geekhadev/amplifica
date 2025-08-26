import ChannelBadge from '@/components/channel-badge';
import { Td, Th } from '@/components/table';
import { Actions } from '@/components/table/actions';
import Empty from '@/components/table/empty';
import Paginate from '@/components/table/paginate';
import { TableFilters } from '@/components/table/table-filters';
import { TableProvider } from '@/components/table/table.context';
import { useIndex } from '@/components/table/useIndex';
import { Table, TableBody, TableHeader, TableRow } from '@/components/ui/table';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import CreateModal from './CreateModal';

const CONFIG = {
  title: 'Productos',
  breadcrumbs: [
    {
      title: 'Productos',
      href: '#',
    },
  ],
  routes: {
    index: 'store.products',
    delete: 'store.products.destroy',
  },
};

export default function Index({ paginate, filters, channels }) {
  const { params } = useIndex({ CONFIG, paginate, filters });

  return (
    <AppLayout breadcrumbs={CONFIG.breadcrumbs}>
      <Head title={CONFIG.title} />
      <TableProvider value={params}>
        <div className="flex h-full flex-1 flex-col p-4">
          <TableFilters
            CreateModal={() => (
              <>
                <a
                  href="/store/products/download"
                  className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
                >
                  Descargar CSV
                </a>
                <CreateModal channels={channels} />
              </>
            )}
          />

          <div className="h-[calc(100vh-190px)] overflow-y-auto rounded-md">
            {paginate.data.length === 0 && <Empty />}

            {paginate.data.length > 0 && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <Th order="true" keyName="name" label="Nombre" />
                    <Th label="SKU Part" />
                    <Th label="Precio" />
                    <Th label="Canal" />
                    <Th size="min" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginate.data.map(product => (
                    <TableRow key={product.id}>
                      <Td keyName="name" label={product.name} />
                      <Td keyName="sku_part" label={product.sku_part} />
                      <Td keyName="price" label={product.price} />
                      <Td label={<ChannelBadge channel={product.channel} />} />
                      <Td keyName="actions" label={<Actions row={product} />} />
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>

          <Paginate />
        </div>
      </TableProvider>
    </AppLayout>
  );
}
