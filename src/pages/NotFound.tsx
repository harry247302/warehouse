import { Link } from 'react-router-dom'
import { PageTransition } from '../layout/PageTransition'
import { Card } from '../components/ui/Card'

export default function NotFound() {
  return (
    <PageTransition>
      <Card className="p-6">
        <div className="text-base font-semibold tracking-tight">Page not found</div>
        <div className="mt-2 text-sm text-muted">That route doesn’t exist in this demo.</div>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex h-10 items-center justify-center rounded-2xl bg-[rgb(var(--primary))] px-4 text-sm font-medium text-white shadow-sm transition hover:bg-[rgb(var(--primary)/0.92)] focus-visible:outline-none focus-visible:ring-2 ring-primary/25"
          >
            Back to dashboard
          </Link>
        </div>
      </Card>
    </PageTransition>
  )
}

