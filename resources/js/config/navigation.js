import { Boxes, Building, CreditCard, LayoutGrid, Settings, ShoppingCart } from 'lucide-react';

export const itemsSystems = [
  {
    title: 'Dashboard',
    href: '/dashboard',
    icon: LayoutGrid,
  },
  {
    title: 'Ordenes',
    href: '/sale/orders',
    icon: ShoppingCart,
  },
  {
    title: 'Productos',
    href: '/store/products',
    icon: Boxes,
  },
  {
    title: 'Empresas',
    href: '/configuration/companies',
    icon: Building,
  },
  {
    title: 'Suscripciones',
    href: '#',
    icon: CreditCard,
    links: [
      {
        title: 'Mis facturas',
        href: '#',
      },
      {
        title: 'Mi suscripción',
        href: '#',
      },
    ],
  },
  {
    title: 'Configuración',
    href: '#',
    icon: Settings,
    links: [
      {
        title: 'Usuarios',
        href: '/configuration/users',
      },
    ],
  },
];
