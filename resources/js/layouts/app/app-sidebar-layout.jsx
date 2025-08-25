import { AppContent } from '@/components/app-content';
import { AppShell } from '@/components/app-shell';
import { AppSidebar } from '@/components/app-sidebar';
import { AppSidebarHeader } from '@/components/app-sidebar-header';
import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { Toaster, toast } from 'sonner';

export default function AppSidebarLayout({ children, breadcrumbs = [] }) {
  const { flash, errors } = usePage().props;

  useEffect(() => {
    if (flash && typeof flash === 'object' && Object.keys(flash).length > 0) {
      const { type = 'success', message } = flash;
      if (message) {
        toast[type](message);
      }
    } else if (errors && Object.keys(errors).length > 0) {
      toast['error']('Ha ocurrido un error.');
    }
  }, [flash, errors]);

  return (
    <AppShell variant="sidebar">
      <AppSidebar />
      <AppContent variant="sidebar">
        <AppSidebarHeader breadcrumbs={breadcrumbs} />
        {children}
      </AppContent>
      <Toaster richColors closeButton position="top-center" />
    </AppShell>
  );
}
