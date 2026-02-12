import { createBrowserRouter, Navigate } from 'react-router-dom'
import { RequireAuth } from './RequireAuth'
import { AppShell } from '../components/layout/AppShell'
import { LoginPage } from '../pages/LoginPage'
import { DashboardPage } from '../pages/DashboardPage'
import { FunctionalMatrixPage } from '../pages/FunctionalMatrixPage'
import { ClientUsageMatrixPage } from '../pages/ClientUsageMatrixPage'
import { ImportExportPage } from '../pages/ImportExportPage'
import { PermissionManagementPage } from '../pages/PermissionManagementPage'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/app/dashboard" replace /> },
  { path: '/login', element: <LoginPage /> },
  {
    path: '/app',
    element: (
      <RequireAuth>
        <AppShell />
      </RequireAuth>
    ),
    children: [
      { path: 'dashboard', element: <DashboardPage /> },
      { path: 'functional-matrix', element: <FunctionalMatrixPage /> },
      { path: 'client-usage-matrix', element: <ClientUsageMatrixPage /> },
      { path: 'import-export', element: <ImportExportPage /> },
      { path: 'permissions', element: <PermissionManagementPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/app/dashboard" replace /> },
])

