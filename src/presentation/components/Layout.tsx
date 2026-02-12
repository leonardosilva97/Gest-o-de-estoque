// Component: Layout
// Layout principal com menu lateral adaptado ao perfil do usuário

import React, { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useUIStore } from '../../store';
import { logoutUseCase } from '../../usecases/auth/LogoutUseCase';
import { UserRole } from '../../domain/entities/User';
import ToastHost from './ToastHost';
import DialogHost from './DialogHost';

export default function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { sidebarOpen, setSidebarOpen } = useUIStore();

  if (!user) return null;

  const isAdmin = user.role === UserRole.ADMIN;

  // Menu para ADMIN
  const adminMenu = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Usuários', path: '/users', icon: '👥' },
    { name: 'Itens Licitados', path: '/items', icon: '📦' },
    { name: 'Fornecedores', path: '/suppliers', icon: '🏢' },
    { name: 'Estoque', path: '/stock', icon: '📋' },
    { name: 'Aprovações', path: '/approvals', icon: '✅' },
    { name: 'Ordens de Fornecimento', path: '/supply-orders', icon: '📄' },
    { name: 'Relatórios', path: '/reports', icon: '📈' },
  ];

  // Menu para USER
  const userMenu = [
    { name: 'Dashboard', path: '/dashboard', icon: '📊' },
    { name: 'Minhas Requisições', path: '/requisitions', icon: '📝' },
  ];

  const menu = isAdmin ? adminMenu : userMenu;

  const handleLogout = async () => {
    await logoutUseCase.execute();
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <ToastHost />
      <DialogHost />
      {/* Sidebar */}
      <aside className={`bg-white border-r border-gray-200 w-64 flex-shrink-0 ${sidebarOpen ? 'block' : 'hidden'} lg:block`}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <h1 className="text-xl font-bold text-brand-700">
              Gestão de Estoque
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              {isAdmin ? 'Administrador' : user.unit}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menu.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-brand-100 text-brand-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* User Info & Logout */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center">
                <span className="text-brand-700 font-semibold">
                  {user.name.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user.name}
                </p>
                <p className="text-xs text-gray-500 truncate">
                  {user.email}
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full px-4 py-2 text-sm text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              ☰
            </button>
            <div className="flex-1" />
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">
                {new Date().toLocaleDateString('pt-BR', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
