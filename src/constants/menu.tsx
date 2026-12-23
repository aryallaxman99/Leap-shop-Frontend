import { Package, Tag, LayoutDashboardIcon } from 'lucide-react'
import type { ReactNode } from 'react'

export interface MenuItem {
  label: string
  path: string
  icon: ReactNode
}

export const MENU_ITEMS: MenuItem[] = [
      {
    label: 'Dashboard',
    path: '/dashboard',
    icon: <LayoutDashboardIcon size={18} />,
  },
  {
    label: 'Products',
    path: '/dashboard/products',
    icon: <Package size={18} />,
  },
  {
    label: 'Categories',
    path: '/dashboard/categories',
    icon: <Tag size={18} />,
  },
]
