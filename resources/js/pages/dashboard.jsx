import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChartComponent } from '@/components/ui/charts/bar-chart';
import { OrderCard } from '@/components/ui/charts/order-card';
import AppLayout from '@/layouts/app-layout';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs = [
  {
    title: 'Dashboard',
    href: '/dashboard',
  },
];

export default function Dashboard() {
  const { dashboardData } = usePage().props;

  const {
    pendingOrders = 0,
    processingOrders = 0,
    bestSellingProducts = [],
    monthlySales = [],
    completedOrders = 0,
    cancelledOrders = 0,
  } = dashboardData || {};

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Dashboard" />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div className="grid auto-rows-min gap-4 md:grid-cols-4">
          <OrderCard
            title="Órdenes Pendientes"
            value={pendingOrders}
            icon="clock"
            description="Órdenes esperando procesamiento"
            className="border-sidebar-border/70 dark:border-sidebar-border"
          />
          <OrderCard
            title="Órdenes Procesando"
            value={processingOrders}
            icon="loader-2"
            description="Órdenes en proceso"
            className="border-sidebar-border/70 dark:border-sidebar-border"
          />
          <OrderCard
            title="Órdenes Completadas"
            value={completedOrders}
            icon="check-circle"
            description="Órdenes completadas"
            className="border-sidebar-border/70 dark:border-sidebar-border"
          />
          <OrderCard
            title="Órdenes Canceladas"
            value={cancelledOrders}
            icon="x-circle"
            description="Órdenes canceladas"
            className="border-sidebar-border/70 dark:border-sidebar-border"
          />
        </div>

        <Card className="border-sidebar-border/70 dark:border-sidebar-border">
          <CardHeader>
            <CardTitle>Productos Más Vendidos</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChartComponent data={bestSellingProducts} />
          </CardContent>
        </Card>
        <Card className="border-sidebar-border/70 dark:border-sidebar-border">
          <CardHeader>
            <CardTitle>Ventas por Mes</CardTitle>
          </CardHeader>
          <CardContent>
            <BarChartComponent data={monthlySales} />
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
