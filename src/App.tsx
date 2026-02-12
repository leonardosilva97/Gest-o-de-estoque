import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './presentation/components/Layout';
import ProtectedRoute from './presentation/components/ProtectedRoute';
import Login from './presentation/pages/Login';
import Dashboard from './presentation/pages/Dashboard';
import UsersPage from './presentation/pages/admin/UsersPage';
import ItemsPage from './presentation/pages/admin/ItemsPage';
import SuppliersPage from './presentation/pages/admin/SuppliersPage';
import StockPage from './presentation/pages/admin/StockPage';
import ApprovalsPage from './presentation/pages/admin/ApprovalsPage';
import SupplyOrdersPage from './presentation/pages/admin/SupplyOrdersPage';
import ReportsPage from './presentation/pages/admin/ReportsPage';
import RequisitionsPage from './presentation/pages/RequisitionsPage';
import { UserRole } from './domain/entities/User';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Protected Routes */}
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />

          {/* ADMIN Only Routes */}
          <Route path="users" element={
            <ProtectedRoute requiredRole={UserRole.ADMIN}>
              <UsersPage />
            </ProtectedRoute>
          } />
          <Route path="items" element={
            <ProtectedRoute requiredRole={UserRole.ADMIN}>
              <ItemsPage />
            </ProtectedRoute>
          } />
          <Route path="suppliers" element={
            <ProtectedRoute requiredRole={UserRole.ADMIN}>
              <SuppliersPage />
            </ProtectedRoute>
          } />
          <Route path="stock" element={
            <ProtectedRoute requiredRole={UserRole.ADMIN}>
              <StockPage />
            </ProtectedRoute>
          } />
          <Route path="approvals" element={
            <ProtectedRoute requiredRole={UserRole.ADMIN}>
              <ApprovalsPage />
            </ProtectedRoute>
          } />
          <Route path="supply-orders" element={
            <ProtectedRoute requiredRole={UserRole.ADMIN}>
              <SupplyOrdersPage />
            </ProtectedRoute>
          } />
          <Route path="reports" element={
            <ProtectedRoute requiredRole={UserRole.ADMIN}>
              <ReportsPage />
            </ProtectedRoute>
          } />

          {/* USER Routes */}
          <Route path="requisitions" element={<RequisitionsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
