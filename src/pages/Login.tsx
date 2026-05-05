import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { Badge } from '../components/ui/Badge'
import { useAuthStore } from '../store/authStore'
import { useToastStore } from '../store/toastStore'

export default function Login() {
  const user = useAuthStore((s) => s.user)
  const login = useAuthStore((s) => s.login)
  const pushToast = useToastStore((s) => s.push)

  const navigate = useNavigate()
  const location = useLocation()
  const from = useMemo(() => {
    const state = location.state as any
    return typeof state?.from?.pathname === 'string' ? state.from.pathname : '/'
  }, [location.state])

  const [email, setEmail] = useState('demo@warehousecrm.io')
  const [password, setPassword] = useState('demo')

  if (user) return <Navigate to="/" replace />

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) {
      pushToast({ tone: 'warning', title: 'Missing fields', message: 'Email and password are required.' })
      return
    }
    login({ email, password })
    pushToast({ tone: 'success', title: 'Welcome back', message: 'Signed in (demo).' })
    navigate(from, { replace: true })
  }

  return (
    <div className="min-h-screen bg-app">
      <div className="mx-auto flex min-h-screen w-full max-w-[1400px] items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="mb-4 flex items-center justify-center gap-2">
            <div className="text-lg font-semibold tracking-tight">Warehouse CRM</div>
            <Badge tone="info">Demo</Badge>
          </div>
          <Card className="p-6">
            <div className="text-base font-semibold tracking-tight">Sign in</div>
            <div className="mt-1 text-sm text-muted">Use any email/password (frontend-only).</div>

            <form onSubmit={submit} className="mt-6 space-y-3">
              <div>
                <div className="text-xs font-medium text-muted">Email</div>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" />
              </div>
              <div>
                <div className="text-xs font-medium text-muted">Password</div>
                <Input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  autoComplete="current-password"
                />
              </div>

              <Button className="w-full" type="submit">
                Sign in
              </Button>

              <div className="text-center text-sm text-muted">
                New here?{' '}
                <Link to="/signup" className="text-[rgb(var(--primary))] hover:underline">
                  Create an account
                </Link>
              </div>
            </form>
          </Card>
        </div>
      </div>
    </div>
  )
}

