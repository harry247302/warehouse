import { useMemo } from 'react'
import { PageTransition } from '../layout/PageTransition'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Table, TBody, TD, TH, THead, TR } from '../components/ui/Table'
import { orders, warehouses } from '../data/mock'

function statusTone(status: string) {
  if (status === 'Delivered') return { tone: 'success' as const }
  if (status === 'Cancelled') return { tone: 'error' as const }
  if (status === 'Pending') return { tone: 'warning' as const }
  return { tone: 'info' as const }
}

export default function Orders() {
  const warehouseById = useMemo(() => new Map(warehouses.map((w) => [w.id, w.name])), [])

  return (
    <PageTransition>
      <div className="space-y-4">
        <div>
          <div className="text-base font-semibold tracking-tight">Orders</div>
          <div className="mt-1 text-sm text-muted">Statuses and activity timeline (dummy data)</div>
        </div>

        <Card className="p-0">
          <Table>
            <THead>
              <TH>Order ID</TH>
              <TH>Customer</TH>
              <TH>Warehouse</TH>
              <TH>Status</TH>
              <TH className="text-right">Date</TH>
            </THead>
            <TBody>
              {orders.map((o) => (
                <TR key={o.id}>
                  <TD className="font-medium">{o.id}</TD>
                  <TD className="text-muted">{o.customer}</TD>
                  <TD className="text-muted">{warehouseById.get(o.warehouseId) ?? o.warehouseId}</TD>
                  <TD>
                    <Badge tone={statusTone(o.status).tone}>{o.status}</Badge>
                  </TD>
                  <TD className="text-right text-muted">{o.date}</TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>
      </div>
    </PageTransition>
  )
}

