import {
  BarChart3,
  Boxes,
  ClipboardList,
  LayoutDashboard,
  Package,
  Warehouse,
} from 'lucide-react'

export const navItems = [
  { to: '/', label: 'Dashboard', Icon: LayoutDashboard },
  { to: '/warehouses', label: 'Warehouses', Icon: Warehouse },
  { to: '/products', label: 'Products', Icon: Package },
  { to: '/inventory', label: 'Inventory', Icon: Boxes },
  { to: '/orders', label: 'Orders', Icon: ClipboardList },
  { to: '/reports', label: 'Reports', Icon: BarChart3 },
] as const

