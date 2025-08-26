import ChannelBadge from '@/components/channel-badge';
import OrderStatusBadge from '@/components/order-status-badge';
import { Td, Th } from '@/components/table';
import { Actions } from '@/components/table/actions';
import Empty from '@/components/table/empty';
import Paginate from '@/components/table/paginate';
import { TableProvider } from '@/components/table/table.context';
import { useIndex } from '@/components/table/useIndex';
import Badge from '@/components/ui/badge';
import { Table, TableBody, TableHeader, TableRow } from '@/components/ui/table';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';

// Función para formatear los detalles de los items
const formatOrderItems = items => {
  if (!items || items.length === 0) {
    return 'No hay productos en esta orden';
  }

  return items
    .map(item => {
      const productName = item.product?.name || 'Producto desconocido';
      const quantity = item.quantity || 0;
      const total = item.total ? parseFloat(item.total).toFixed(2) : '0.00';

      return `• ${productName} (${quantity} x $${total})`;
    })
    .join('\n');
};

const CONFIG = {
  title: 'Órdenes',
  breadcrumbs: [
    {
      title: 'Órdenes',
      href: '#',
    },
  ],
  routes: {
    index: 'sale.orders',
    delete: 'sale.orders.destroy',
  },
};

export default function Index({ paginate, filters }) {
  const { params } = useIndex({ CONFIG, paginate, filters });

  return (
    <AppLayout breadcrumbs={CONFIG.breadcrumbs}>
      <Head title={CONFIG.title} />
      <TableProvider value={params}>
        <div className="flex h-full flex-1 flex-col p-4">
          <div className="flex justify-end">
            <a
              href="/sale/orders/download"
              className="inline-flex items-center justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none"
            >
              Descargar CSV
            </a>
          </div>

          <div className="h-[calc(100vh-190px)] overflow-y-auto rounded-md">
            {paginate.data.length === 0 && <Empty />}

            {paginate.data.length > 0 && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <Th order="true" keyName="number" label="Número de Orden" />
                    <Th order="true" keyName="date" label="Fecha de Orden" />
                    <Th order="true" keyName="status" label="Estado" />
                    <Th order="true" keyName="items" label="Productos" />
                    <Th label="Canal" />
                    <Th size="min" />
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginate.data.map(order => (
                    <TableRow key={order.id}>
                      <Td keyName="number" label={order.number} />
                      <Td
                        keyName="date"
                        label={
                          order.date ? new Date(order.date).toLocaleDateString('es-ES') : 'N/A'
                        }
                      />
                      <Td keyName="status" label={<OrderStatusBadge status={order.status} />} />
                      <Td
                        label={
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Badge className="cursor-help">
                                {order.items.length > 0 ? order.items.length + ' productos' : 'N/A'}
                              </Badge>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-md whitespace-pre-line">
                              <div className="mb-1 font-medium">Detalles de la orden:</div>
                              {formatOrderItems(order.items)}
                            </TooltipContent>
                          </Tooltip>
                        }
                      />
                      <Td label={<ChannelBadge channel={order.channel} />} />
                      <Td keyName="actions" label={<Actions row={order} />} />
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
