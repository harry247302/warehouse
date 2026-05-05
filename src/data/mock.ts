export type Warehouse = {
  id: string
  name: string
  location: string
  manager: string
  totalStock: number
}

export type Product = {
  id: string
  name: string
  sku: string
  category: 'Packaging' | 'Electronics' | 'Apparel' | 'Grocery' | 'Tools'
  price: number
}

export type InventoryRow = {
  productId: string
  warehouseId: string
  stock: number
}

export type Order = {
  id: string
  customer: string
  warehouseId: string
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled'
  date: string
}

export const warehouses: Warehouse[] = [
  { id: 'w1', name: 'North Hub', location: 'Delhi NCR', manager: 'Ayesha Khan', totalStock: 48210 },
  { id: 'w2', name: 'West Fulfillment', location: 'Mumbai', manager: 'Rohit Mehta', totalStock: 39140 },
  { id: 'w3', name: 'South Depot', location: 'Bengaluru', manager: 'Neha Iyer', totalStock: 27480 },
  { id: 'w4', name: 'East Crossdock', location: 'Kolkata', manager: 'Arjun Sen', totalStock: 15320 },
]

export const products: Product[] = [
  { id: 'p1', name: 'Corrugated Box (Large)', sku: 'PKG-BOX-L', category: 'Packaging', price: 2.4 },
  { id: 'p2', name: 'Barcode Scanner X2', sku: 'ELC-SCN-X2', category: 'Electronics', price: 89.0 },
  { id: 'p3', name: 'Safety Gloves (Pair)', sku: 'APP-GLV-SF', category: 'Apparel', price: 4.75 },
  { id: 'p4', name: 'Industrial Tape 48mm', sku: 'PKG-TAP-48', category: 'Packaging', price: 1.2 },
  { id: 'p5', name: 'Steel Utility Knife', sku: 'TLS-KNF-ST', category: 'Tools', price: 6.9 },
  { id: 'p6', name: 'LED Headlamp', sku: 'ELC-LMP-LED', category: 'Electronics', price: 14.5 },
  { id: 'p7', name: 'Pallet Wrap Roll', sku: 'PKG-WRP-PLT', category: 'Packaging', price: 8.25 },
  { id: 'p8', name: 'Instant Coffee (1kg)', sku: 'GRC-CFE-1K', category: 'Grocery', price: 11.0 },
  { id: 'p9', name: 'Work Boots (Size 9)', sku: 'APP-BTS-09', category: 'Apparel', price: 42.0 },
]

export const inventory: InventoryRow[] = [
  { productId: 'p1', warehouseId: 'w1', stock: 12450 },
  { productId: 'p1', warehouseId: 'w2', stock: 9050 },
  { productId: 'p2', warehouseId: 'w1', stock: 18 },
  { productId: 'p2', warehouseId: 'w3', stock: 6 },
  { productId: 'p3', warehouseId: 'w2', stock: 320 },
  { productId: 'p3', warehouseId: 'w4', stock: 25 },
  { productId: 'p4', warehouseId: 'w1', stock: 2100 },
  { productId: 'p5', warehouseId: 'w3', stock: 0 },
  { productId: 'p6', warehouseId: 'w2', stock: 42 },
  { productId: 'p7', warehouseId: 'w4', stock: 12 },
  { productId: 'p8', warehouseId: 'w1', stock: 160 },
  { productId: 'p9', warehouseId: 'w3', stock: 7 },
]

export const orders: Order[] = [
  { id: 'ORD-10091', customer: 'Atlas Retail', warehouseId: 'w2', status: 'Processing', date: '2026-05-05' },
  { id: 'ORD-10092', customer: 'Nova Logistics', warehouseId: 'w1', status: 'Shipped', date: '2026-05-05' },
  { id: 'ORD-10093', customer: 'BrightMart', warehouseId: 'w3', status: 'Pending', date: '2026-05-05' },
  { id: 'ORD-10088', customer: 'UrbanSupply', warehouseId: 'w1', status: 'Delivered', date: '2026-05-04' },
  { id: 'ORD-10084', customer: 'Kite Commerce', warehouseId: 'w4', status: 'Cancelled', date: '2026-05-03' },
]

export const stockMovement = [
  { date: 'Apr 26', stock: 98500 },
  { date: 'Apr 27', stock: 100120 },
  { date: 'Apr 28', stock: 99210 },
  { date: 'Apr 29', stock: 101400 },
  { date: 'Apr 30', stock: 103900 },
  { date: 'May 01', stock: 102250 },
  { date: 'May 02', stock: 104700 },
  { date: 'May 03', stock: 105120 },
  { date: 'May 04', stock: 106090 },
  { date: 'May 05', stock: 105480 },
]

export const warehouseWiseStock = warehouses.map((w) => ({
  warehouse: w.name.split(' ')[0],
  stock: w.totalStock,
}))

export const categoryDistribution = [
  { name: 'Packaging', value: 42 },
  { name: 'Electronics', value: 18 },
  { name: 'Apparel', value: 16 },
  { name: 'Grocery', value: 14 },
  { name: 'Tools', value: 10 },
]

