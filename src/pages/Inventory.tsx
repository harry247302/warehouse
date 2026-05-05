import { useMemo } from 'react'
import { PageTransition } from '../layout/PageTransition'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Table, TBody, TD, TH, THead, TR } from '../components/ui/Table'
import { inventory, products, warehouses } from '../data/mock'
import { useAppStore } from '../store/appStore'

function statusTone(stock: number) {
  if (stock <= 0) return { label: 'Out of Stock', tone: 'error' as const }
  if (stock <= 12) return { label: 'Low Stock', tone: 'warning' as const }
  return { label: 'In Stock', tone: 'success' as const }
}

export default function Inventory() {
  const selectedWarehouseId = useAppStore((s) => s.selectedWarehouseId)
  const setSelectedWarehouseId = useAppStore((s) => s.setSelectedWarehouseId)

  const rows = useMemo(() => {
    const productById = new Map(products.map((p) => [p.id, p]))
    const warehouseById = new Map(warehouses.map((w) => [w.id, w]))

    return inventory
      .filter((r) => (selectedWarehouseId === 'all' ? true : r.warehouseId === selectedWarehouseId))
      .map((r) => {
        const p = productById.get(r.productId)!
        const w = warehouseById.get(r.warehouseId)!
        return {
          key: `${r.productId}-${r.warehouseId}`,
          product: p.name,
          sku: p.sku,
          warehouse: w.name,
          stock: r.stock,
        }
      })
      .sort((a, b) => a.stock - b.stock)
  }, [selectedWarehouseId])

  return (
    <PageTransition>
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-base font-semibold tracking-tight">Inventory</div>
            <div className="mt-1 text-sm text-muted">Filter stock by warehouse (global state)</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs font-medium text-muted">Warehouse</div>
            <select
              value={selectedWarehouseId}
              onChange={(e) => setSelectedWarehouseId(e.target.value as any)}
              className="h-10 rounded-2xl border border-app bg-white/5 px-3 text-sm text-fg outline-none transition focus:ring-2 ring-primary/25"
            >
              <option value="all">All warehouses</option>
              {warehouses.map((w) => (
                <option key={w.id} value={w.id}>
                  {w.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <Card className="p-0">
          <Table>
            <THead>
              <TH>Product</TH>
              <TH>SKU</TH>
              <TH>Warehouse</TH>
              <TH className="text-right">Stock</TH>
              <TH>Status</TH>
            </THead>
            <TBody>
              {rows.map((r) => {
                const s = statusTone(r.stock)
                return (
                  <TR key={r.key}>
                    <TD className="font-medium">{r.product}</TD>
                    <TD className="text-muted">{r.sku}</TD>
                    <TD className="text-muted">{r.warehouse}</TD>
                    <TD className="text-right font-medium">{r.stock.toLocaleString()}</TD>
                    <TD>
                      <Badge tone={s.tone}>{s.label}</Badge>
                    </TD>
                  </TR>
                )
              })}
            </TBody>
          </Table>
        </Card>
      </div>
    </PageTransition>
  )
}

