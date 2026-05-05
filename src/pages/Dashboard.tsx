import { PageTransition } from '../layout/PageTransition'
import { Card, CardContent, CardHeader, CardTitle, CardValue } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Table, TBody, TD, TH, THead, TR } from '../components/ui/Table'
import {
  categoryDistribution,
  orders,
  stockMovement,
  warehouseWiseStock,
  products,
  inventory,
} from '../data/mock'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const pieColors = [
  'rgb(var(--primary))',
  'rgb(16 185 129)',
  'rgb(245 158 11)',
  'rgb(239 68 68)',
  'rgb(148 163 184)',
]

function StatCard({ label, value, tone }: { label: string; value: string; tone?: 'info' | 'success' | 'warning' | 'error' }) {
  return (
    <Card className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-white/4 blur-2xl" />
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{label}</span>
          <Badge tone={tone ?? 'info'}>{tone ?? 'info'}</Badge>
        </CardTitle>
        <CardValue>{value}</CardValue>
      </CardHeader>
    </Card>
  )
}

export default function Dashboard() {
  const totalProducts = products.length
  const totalStock = inventory.reduce((acc, r) => acc + r.stock, 0)
  const lowStockAlerts = inventory.filter((r) => r.stock > 0 && r.stock <= 12).length
  const ordersToday = orders.filter((o) => o.date === '2026-05-05').length

  return (
    <PageTransition>
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <StatCard label="Total Products" value={String(totalProducts)} tone="info" />
          <StatCard label="Total Stock" value={totalStock.toLocaleString()} tone="success" />
          <StatCard label="Low Stock Alerts" value={String(lowStockAlerts)} tone="warning" />
          <StatCard label="Orders Today" value={String(ordersToday)} tone="info" />
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <Card className="xl:col-span-2">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold tracking-tight">Stock movement</div>
                  <div className="mt-1 text-sm text-muted">Smooth trend over the last 10 days</div>
                </div>
                <Badge tone="info">Line</Badge>
              </div>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stockMovement} margin={{ left: 8, right: 18, top: 10, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                  <XAxis dataKey="date" stroke="rgba(148,163,184,0.7)" tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(148,163,184,0.7)" tickLine={false} axisLine={false} width={44} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(30,41,59,0.95)',
                      border: '1px solid rgba(51,65,85,1)',
                      borderRadius: 16,
                      color: 'rgba(226,232,240,1)',
                    }}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="stock"
                    stroke="rgb(var(--primary))"
                    strokeWidth={3}
                    dot={false}
                    name="Total stock"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold tracking-tight">Category distribution</div>
                  <div className="mt-1 text-sm text-muted">Product mix (dummy)</div>
                </div>
                <Badge tone="info">Pie</Badge>
              </div>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(30,41,59,0.95)',
                      border: '1px solid rgba(51,65,85,1)',
                      borderRadius: 16,
                      color: 'rgba(226,232,240,1)',
                    }}
                  />
                  <Legend />
                  <Pie
                    data={categoryDistribution}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={86}
                    stroke="rgba(0,0,0,0)"
                    paddingAngle={2}
                  >
                    {categoryDistribution.map((_, idx) => (
                      <Cell key={idx} fill={pieColors[idx % pieColors.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold tracking-tight">Warehouse-wise stock</div>
                  <div className="mt-1 text-sm text-muted">Total stock by warehouse</div>
                </div>
                <Badge tone="info">Bar</Badge>
              </div>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={warehouseWiseStock} margin={{ left: 8, right: 18, top: 10, bottom: 0 }}>
                  <CartesianGrid stroke="rgba(148,163,184,0.12)" vertical={false} />
                  <XAxis dataKey="warehouse" stroke="rgba(148,163,184,0.7)" tickLine={false} axisLine={false} />
                  <YAxis stroke="rgba(148,163,184,0.7)" tickLine={false} axisLine={false} width={44} />
                  <Tooltip
                    contentStyle={{
                      background: 'rgba(30,41,59,0.95)',
                      border: '1px solid rgba(51,65,85,1)',
                      borderRadius: 16,
                      color: 'rgba(226,232,240,1)',
                    }}
                  />
                  <Bar dataKey="stock" fill="rgb(var(--primary))" radius={[14, 14, 6, 6]} name="Stock" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold tracking-tight">Recent orders</div>
                  <div className="mt-1 text-sm text-muted">Latest activity</div>
                </div>
                <Badge tone="info">Table</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <THead>
                  <TH>Order</TH>
                  <TH>Customer</TH>
                  <TH>Status</TH>
                  <TH className="text-right">Date</TH>
                </THead>
                <TBody>
                  {orders.slice(0, 5).map((o) => (
                    <TR key={o.id}>
                      <TD className="font-medium">{o.id}</TD>
                      <TD className="text-muted">{o.customer}</TD>
                      <TD>
                        <Badge
                          tone={
                            o.status === 'Delivered'
                              ? 'success'
                              : o.status === 'Cancelled'
                                ? 'error'
                                : o.status === 'Pending'
                                  ? 'warning'
                                  : 'info'
                          }
                        >
                          {o.status}
                        </Badge>
                      </TD>
                      <TD className="text-right text-muted">{o.date}</TD>
                    </TR>
                  ))}
                </TBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageTransition>
  )
}

