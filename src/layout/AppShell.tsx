import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { TopNav } from './TopNav'
import { ToastViewport } from './ToastViewport'

export function AppShell() {
  return (
    <div className="min-h-screen bg-app">
      <div className="mx-auto flex min-h-screen w-full max-w-[1400px] gap-4 p-4">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col gap-4">
          <TopNav />
          <main className="min-w-0 flex-1">
            <div className="rounded-2xl border border-app bg-card p-4 shadow-[0_18px_50px_-45px_rgba(0,0,0,0.75)] md:p-6">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
      <ToastViewport />
    </div>
  )
}

