import { PageTransition } from '../layout/PageTransition'
import { Card } from '../components/ui/Card'
import { Skeleton } from '../components/ui/Skeleton'

export default function Reports() {
  return (
    <PageTransition>
      <Card className="p-6">
        <div className="text-base font-semibold tracking-tight">Reports</div>
        <div className="mt-2 text-sm text-muted">
          Placeholder for KPI exports, drill-downs, and scheduled reports (frontend-only demo).
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      </Card>
    </PageTransition>
  )
}

