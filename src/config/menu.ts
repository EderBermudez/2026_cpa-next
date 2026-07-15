// src/config/menu.ts

export interface SubmenuItem {
  title: string;
  path: string;
  roles?: string[]; // Por si a futuro ocultas menús según el usuario
}

export interface MenuItem {
  title: string;
  icon: string;
  path?: string;
  submenu?: SubmenuItem[];
}

export const SIDEBAR_MENU: MenuItem[] = [
  { title: 'Dashboard', icon: 'dashboard', path: '/' },
  {
    title: 'Proyectos',
    icon: 'account_tree',
    submenu: [
      { title: 'Activos', path: '/proyectos/activos' },
      { title: 'Archivo', path: '/proyectos/archivo' },
    ],
  },
  {
    title: 'Finanzas',
    icon: 'payments',
    submenu: [
      { title: 'Facturas', path: '/finanzas/facturas' },
      { title: 'Gastos', path: '/finanzas/gastos' },
    ],
  },
];