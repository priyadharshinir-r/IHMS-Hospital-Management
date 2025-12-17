import { NavigationItem } from '@/types';

export const navigationItems: NavigationItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'LayoutDashboard',
    path: '/',
  },
  {
    id: 'opd-ipd',
    label: 'OPD & IPD Operations',
    icon: 'Activity',
    path: '/opd-ipd',
  },
  {
    id: 'emergency',
    label: 'Emergency Management',
    icon: 'AlertTriangle',
    path: '/emergency',
  },
  {
    id: 'pharmacy',
    label: 'Pharmacy & Medication Safety',
    icon: 'Pill',
    path: '/pharmacy',
  },
  {
    id: 'laboratory',
    label: 'Laboratory & Reports',
    icon: 'Microscope',
    path: '/laboratory',
  },
  {
    id: 'pregnancy',
    label: 'Pregnancy & Women Care',
    icon: 'Baby',
    path: '/pregnancy',
  },
  {
    id: 'accessibility',
    label: 'Accessibility & Disabled Care',
    icon: 'Users',
    path: '/accessibility',
  },
  {
    id: 'billing',
    label: 'Billing & Finance',
    icon: 'CreditCard',
    path: '/billing',
  },
  {
    id: 'audit',
    label: 'Audit & Compliance',
    icon: 'Shield',
    path: '/audit',
  },
  {
    id: 'settings',
    label: 'Settings & Users',
    icon: 'Settings',
    path: '/settings',
  },
];