// Component: Protected Route
// Protege rotas que requerem autenticação

import type { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { type UserRole } from '../../domain/entities/User';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredRole?: UserRole;
}

export default function ProtectedRoute({ children, requiredRole }: ProtectedRouteProps) {
  const { isAuthenticated, user, hasHydrated } = useAuthStore();

  // Evita redirect antes do Zustand reidratar o estado do localStorage
  if (!hasHydrated) return null;

  // Não autenticado
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Verificar perfil se necessário
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

