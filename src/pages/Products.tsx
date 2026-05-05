import { useMemo, useState } from 'react'
import { PageTransition } from '../layout/PageTransition'
import { products as seedProducts, type Product } from '../data/mock'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Modal } from '../components/ui/Modal'
import { Table, TBody, TD, TH, THead, TR } from '../components/ui/Table'
import { Badge } from '../components/ui/Badge'
import { useToastStore } from '../store/toastStore'

const categories: Product['category'][] = ['Packaging', 'Electronics', 'Apparel', 'Grocery', 'Tools']

export default function Products() {
  const pushToast = useToastStore((s) => s.push)
  const [items, setItems] = useState<Product[]>(seedProducts)
  const [q, setQ] = useState('')
  const [category, setCategory] = useState<'all' | Product['category']>('all')
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Product | null>(null)
  const [draft, setDraft] = useState({ name: '', sku: '', category: 'Packaging' as Product['category'], price: '0' })

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase()
    return items.filter((p) => {
      const matchesQ =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.sku.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      const matchesCat = category === 'all' ? true : p.category === category
      return matchesQ && matchesCat
    })
  }, [items, q, category])

  const startAdd = () => {
    setEditing(null)
    setDraft({ name: '', sku: '', category: 'Packaging', price: '0' })
    setOpen(true)
  }

  const startEdit = (p: Product) => {
    setEditing(p)
    setDraft({ name: p.name, sku: p.sku, category: p.category, price: String(p.price) })
    setOpen(true)
  }

  const save = () => {
    const price = Math.max(0, Number(draft.price || 0))
    if (!draft.name.trim() || !draft.sku.trim()) {
      pushToast({ tone: 'warning', title: 'Missing fields', message: 'Name and SKU are required.' })
      return
    }

    if (editing) {
      setItems((prev) =>
        prev.map((p) =>
          p.id === editing.id
            ? { ...p, name: draft.name, sku: draft.sku, category: draft.category, price }
            : p,
        ),
      )
      pushToast({ tone: 'success', title: 'Product updated' })
    } else {
      setItems((prev) => [
        {
          id: `p${prev.length + 1}`,
          name: draft.name,
          sku: draft.sku,
          category: draft.category,
          price,
        },
        ...prev,
      ])
      pushToast({ tone: 'success', title: 'Product added' })
    }
    setOpen(false)
  }

  return (
    <PageTransition>
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-base font-semibold tracking-tight">Products</div>
            <div className="mt-1 text-sm text-muted">{filtered.length} shown • {items.length} total</div>
          </div>
          <Button onClick={startAdd}>Add product</Button>
        </div>

        <Card className="p-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center">
            <div className="flex-1">
              <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, SKU, category…" />
            </div>
            <div className="flex items-center gap-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="h-10 rounded-2xl border border-app bg-white/5 px-3 text-sm text-fg outline-none transition focus:ring-2 ring-primary/25"
              >
                <option value="all">All categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <Button
                variant="secondary"
                onClick={() => {
                  setQ('')
                  setCategory('all')
                  pushToast({ tone: 'info', title: 'Filters reset' })
                }}
              >
                Reset
              </Button>
            </div>
          </div>
        </Card>

        <Card className="p-0">
          <Table>
            <THead>
              <TH>Product name</TH>
              <TH>SKU</TH>
              <TH>Category</TH>
              <TH className="text-right">Price</TH>
              <TH className="text-right">Actions</TH>
            </THead>
            <TBody>
              {filtered.map((p) => (
                <TR key={p.id}>
                  <TD className="font-medium">{p.name}</TD>
                  <TD className="text-muted">{p.sku}</TD>
                  <TD>
                    <Badge tone="info">{p.category}</Badge>
                  </TD>
                  <TD className="text-right">${p.price.toFixed(2)}</TD>
                  <TD className="text-right">
                    <Button variant="secondary" size="sm" onClick={() => startEdit(p)}>
                      Edit
                    </Button>
                  </TD>
                </TR>
              ))}
            </TBody>
          </Table>
        </Card>

        <Modal
          open={open}
          title={editing ? 'Edit product' : 'Add product'}
          description="UI-only modal. Data is stored in component state."
          onClose={() => setOpen(false)}
          footer={
            <div className="flex items-center justify-end gap-2">
              <Button variant="secondary" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={save}>Save</Button>
            </div>
          }
        >
          <div className="grid grid-cols-1 gap-3">
            <div>
              <div className="text-xs font-medium text-muted">Name</div>
              <Input value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} />
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <div className="text-xs font-medium text-muted">SKU</div>
                <Input value={draft.sku} onChange={(e) => setDraft((d) => ({ ...d, sku: e.target.value }))} />
              </div>
              <div>
                <div className="text-xs font-medium text-muted">Category</div>
                <select
                  value={draft.category}
                  onChange={(e) => setDraft((d) => ({ ...d, category: e.target.value as Product['category'] }))}
                  className="h-10 w-full rounded-2xl border border-app bg-white/5 px-3 text-sm text-fg outline-none transition focus:ring-2 ring-primary/25"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-muted">Price (USD)</div>
              <Input
                inputMode="decimal"
                value={draft.price}
                onChange={(e) => setDraft((d) => ({ ...d, price: e.target.value }))}
              />
            </div>
          </div>
        </Modal>
      </div>
    </PageTransition>
  )
}

