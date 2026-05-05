import './App.css'
import { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppShell } from './layout/AppShell'
import { RequireAuth } from './layout/RequireAuth'
import Dashboard from './pages/Dashboard'
import Warehouses from './pages/Warehouses'
import Products from './pages/Products'
import Inventory from './pages/Inventory'
import Orders from './pages/Orders'
import Reports from './pages/Reports'
import NotFound from './pages/NotFound'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { initThemeFromStorage } from './store/appStore'
import { initAuthFromStorage } from './store/authStore'

const router = createBrowserRouter([
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/signup',
    element: <Signup />,
  },
  {
    path: '/',
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'warehouses', element: <Warehouses /> },
      { path: 'products', element: <Products /> },
      { path: 'inventory', element: <Inventory /> },
      { path: 'orders', element: <Orders /> },
      { path: 'reports', element: <Reports /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

function App() {
  useEffect(() => {
    initThemeFromStorage()
    initAuthFromStorage()
  }, [])

  return <RouterProvider router={router} />
}

export default App
