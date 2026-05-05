import { useMemo, useState } from 'react'
import { PageTransition } from '../layout/PageTransition'
import { warehouses as seedWarehouses, type Warehouse } from '../data/mock'
import { Card } from '../components/ui/Card'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Modal } from '../components/ui/Modal'
import { Input } from '../components/ui/Input'
import { useToastStore } from '../store/toastStore'

export default function Warehouses() {
  const pushToast = useToastStore((s) => s.push)
  const [items, setItems] = useState<Warehouse[]>(seedWarehouses)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState<Warehouse | null>(null)
  const [draft, setDraft] = useState({ name: '', location: '', manager: '', totalStock: '0' })

  const title = editing ? 'Edit warehouse' : 'Add warehouse'

  const total = useMemo(() => items.reduce((acc, w) => acc + w.totalStock, 0), [items])

  const startAdd = () => {
    setEditing(null)
    setDraft({ name: '', location: '', manager: '', totalStock: '0' })
    setOpen(true)
  }

  const startEdit = (w: Warehouse) => {
    setEditing(w)
    setDraft({
      name: w.name,
      location: w.location,
      manager: w.manager,
      totalStock: String(w.totalStock),
    })
    setOpen(true)
  }

  const save = () => {
    const totalStock = Math.max(0, Number(draft.totalStock || 0))
    if (!draft.name.trim()) {
      pushToast({ tone: 'warning', title: 'Name required', message: 'Please enter a warehouse name.' })
      return
    }

    if (editing) {
      setItems((prev) =>
        prev.map((w) =>
          w.id === editing.id
            ? { ...w, name: draft.name, location: draft.location, manager: draft.manager, totalStock }
            : w,
        ),
      )
      pushToast({ tone: 'success', title: 'Warehouse updated' })
    } else {
      setItems((prev) => [
        {
          id: `w${prev.length + 1}`,
          name: draft.name,
          location: draft.location,
          manager: draft.manager,
          totalStock,
        },
        ...prev,
      ])
      pushToast({ tone: 'success', title: 'Warehouse added' })
    }
    setOpen(false)
  }

  return (
    <PageTransition>
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-base font-semibold tracking-tight">Warehouses</div>
            <div className="mt-1 text-sm text-muted">
              {items.length} warehouses • {total.toLocaleString()} total stock (dummy)
            </div>
          </div>
          <Button onClick={startAdd}>Add warehouse</Button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((w) => (
            <Card key={w.id} className="p-5 transition hover:translate-y-[-1px] hover:border-white/15">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="truncate text-base font-semibold tracking-tight">{w.name}</div>
                  <div className="mt-1 text-sm text-muted">{w.location}</div>
                </div>
                <Badge tone="info">{w.id.toUpperCase()}</Badge>
              </div>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-app bg-white/3 p-3">
                  <div className="text-xs text-muted">Manager</div>
                  <div className="mt-1 text-sm font-medium">{w.manager}</div>
                </div>
                <div className="rounded-2xl border border-app bg-white/3 p-3">
                  <div className="text-xs text-muted">Total stock</div>
                  <div className="mt-1 text-sm font-medium">{w.totalStock.toLocaleString()}</div>
                </div>
              </div>
              <div className="mt-5 flex justify-end">
                <Button variant="secondary" onClick={() => startEdit(w)}>
                  Edit
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <Modal
          open={open}
          title={title}
          description="This is UI-only: changes are stored in local component state."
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
              <div className="text-xs font-medium text-muted">Warehouse name</div>
              <Input value={draft.name} onChange={(e) => setDraft((d) => ({ ...d, name: e.target.value }))} />
            </div>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              <div>
                <div className="text-xs font-medium text-muted">Location</div>
                <Input
                  value={draft.location}
                  onChange={(e) => setDraft((d) => ({ ...d, location: e.target.value }))}
                />
              </div>
              <div>
                <div className="text-xs font-medium text-muted">Manager</div>
                <Input
                  value={draft.manager}
                  onChange={(e) => setDraft((d) => ({ ...d, manager: e.target.value }))}
                />
              </div>
            </div>
            <div>
              <div className="text-xs font-medium text-muted">Total stock</div>
              <Input
                inputMode="numeric"
                value={draft.totalStock}
                onChange={(e) => setDraft((d) => ({ ...d, totalStock: e.target.value }))}
              />
            </div>
          </div>
        </Modal>
      </div>
    </PageTransition>
  )
}

