import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { cn } from "../../utils/cn";
import { motion, AnimatePresence } from "framer-motion";
import DashboardIcon from "@mui/icons-material/Dashboard";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PeopleIcon from "@mui/icons-material/People";
import DescriptionIcon from "@mui/icons-material/Description";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import SearchIcon from "@mui/icons-material/Search";
import AddIcon from "@mui/icons-material/Add";
import NotificationsIcon from "@mui/icons-material/Notifications";
import SettingsIcon from "@mui/icons-material/Settings";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import FavoriteIcon from "@mui/icons-material/Favorite";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import { useContext } from "react";
import { ThemeContext } from "../../contexts/ThemeContext";

interface NavigationItem {
  name: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  description?: string;
}

const sidebarVariants = {
  expanded: { width: "18rem" },
  collapsed: { width: "5rem" },
};

const Layout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const navigation: NavigationItem[] = [
    {
      name: "Dashboard",
      href: "/",
      description: "Visão geral",
      icon: <DashboardIcon fontSize="small" />,
    },
    {
      name: "Agendamentos",
      href: "/agendamentos",
      description: "Consultas e procedimentos",
      badge: 3,
      icon: <CalendarTodayIcon fontSize="small" />,
    },
    {
      name: "Pacientes",
      href: "/pacientes",
      description: "Cadastro e histórico",
      icon: <PeopleIcon fontSize="small" />,
    },
    {
      name: "Prontuários",
      href: "/prontuario",
      description: "Registros médicos",
      icon: <DescriptionIcon fontSize="small" />,
    },
    {
      name: "Financeiro",
      href: "/financeiro",
      description: "Pagamentos e relatórios",
      icon: <AttachMoneyIcon fontSize="small" />,
    },
  ];

  return (
    <div className="h-screen flex bg-gradient-to-br overflow-hidden">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 backdrop-blur-sm" />
        </div>
      )}

      {/* Sidebar */}
      <motion.div
        className={cn(
          "fixed inset-y-0 left-0 z-50 transform transition-all duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
          "bg-white/95 backdrop-blur-xl border-r border-gray-200/50 shadow-xl h-screen",
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
        animate={sidebarCollapsed ? "collapsed" : "expanded"}
        variants={sidebarVariants}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        initial={false}
        style={{ overflow: 'visible' }}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div 
            className="flex items-center justify-between h-20 px-6 relative overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)'
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
            <div className="flex items-center space-x-3 relative z-10">
              {!sidebarCollapsed && (
                <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                  <FavoriteIcon fontSize="medium" />
                </div>
              )}
              {!sidebarCollapsed && (
                <div>
                  <h1 className="text-xl font-bold text-white font-forum">
                    Clínica SaaS
                  </h1>
                  <p className="text-xs text-white/80">Sistema de Gestão</p>
                </div>
              )}
            </div>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden lg:flex w-8 h-8 items-center justify-center rounded-lg bg-white/20 hover:bg-white/30 transition-all duration-300 relative z-10 group"
              title={sidebarCollapsed ? "Expandir sidebar" : "Recolher sidebar"}
            >
              <ChevronRightIcon
                fontSize="small"
                className={cn(
                  "text-white transition-transform duration-300",
                  sidebarCollapsed && "rotate-180"
                )}
              />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto scrollbar-hide" style={{ overflow: 'visible' }}>
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <div key={item.name} className="relative group" style={{ overflow: 'visible' }}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.2 }}
                    style={{ overflow: 'visible' }}
                  >
                    <Link
                      to={item.href}
                      className={cn(
                        "flex items-center text-sm font-medium rounded-xl transition-all duration-300 relative overflow-hidden",
                        sidebarCollapsed ? "px-2 py-3 justify-center" : "px-4 py-4",
                        isActive
                          ? "text-white shadow-lg"
                          : "text-gray-700 hover:bg-gradient-to-r hover:from-gray-100 hover:to-gray-50 hover:text-gray-900"
                      )}
                      style={isActive ? {
                        background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)',
                        boxShadow: '0 10px 25px -5px rgba(204, 153, 12, 0.25)'
                      } : {}}
                      onClick={() => setSidebarOpen(false)}
                    >
                      {isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent" />
                      )}
                      <div
                        className={cn(
                          "flex items-center justify-center rounded-lg transition-all duration-300 relative z-10",
                          sidebarCollapsed ? "w-10 h-10" : "w-10 h-10 mr-4",
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-gray-100 text-gray-600 group-hover:bg-yellow-100 group-hover:text-yellow-700"
                        )}
                      >
                        {item.icon}
                      </div>
                      {!sidebarCollapsed && (
                        <div className="flex-1 relative z-10">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold">{item.name}</p>
                              <p
                                className={cn(
                                  "text-xs mt-0.5 transition-colors",
                                  isActive ? "text-white/80" : "text-gray-500"
                                )}
                              >
                                {item.description}
                              </p>
                            </div>
                            {item.badge && (
                              <span
                                className={cn(
                                  "px-2.5 py-1 text-xs font-bold rounded-full transition-all duration-300",
                                  isActive
                                    ? "bg-white/20 text-white"
                                    : "text-yellow-700 group-hover:text-white"
                                )}
                                style={!isActive ? {
                                  background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)'
                                } : {}}
                              >
                                {item.badge}
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                      {sidebarCollapsed && item.badge && (
                        <span 
                          className="absolute -top-0.5 -right-0.5 w-5 h-5 text-white text-xs rounded-full flex items-center justify-center font-bold shadow-lg z-10"
                          style={{
                            background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)',
                            minWidth: '20px',
                            minHeight: '20px'
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </motion.div>
                  {sidebarCollapsed && (
                    <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-lg">
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45" />
                      <div className="font-medium">{item.name}</div>
                      <div className="text-xs text-gray-300 mt-1">{item.description}</div>
                      {item.badge && (
                        <div className="text-xs text-yellow-300 mt-1 font-semibold">
                          {item.badge} pendente{item.badge > 1 ? 's' : ''}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* User info */}
          <div className="p-4 border-t border-gray-200/50">
            <div
              className={cn(
                "flex items-center rounded-xl bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-50 transition-all duration-300 cursor-pointer group relative",
                sidebarCollapsed ? "justify-center p-2" : "p-3"
              )}
              title={sidebarCollapsed ? "Dr. Exemplo - Administrador" : ""}
            >
              <div className="relative">
                <div 
                  className={cn(
                    "rounded-xl flex items-center justify-center shadow-lg",
                    sidebarCollapsed ? "w-10 h-10" : "w-12 h-12"
                  )}
                  style={{
                    background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)'
                  }}
                >
                  <span className={cn(
                    "text-white font-bold",
                    sidebarCollapsed ? "text-xs" : "text-sm"
                  )}>DR</span>
                </div>
                <div className={cn(
                  "absolute bg-green-500 border-2 border-white rounded-full",
                  sidebarCollapsed ? "-bottom-0.5 -right-0.5 w-3 h-3" : "-bottom-1 -right-1 w-4 h-4"
                )} />
              </div>
              {!sidebarCollapsed && (
                <div className="ml-4 flex-1">
                  <p className="text-sm font-semibold text-gray-900 group-hover:text-yellow-700 transition-colors">
                    Dr. Exemplo
                  </p>
                  <p className="text-xs text-gray-500">Administrador</p>
                  <div className="flex items-center mt-1">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                    <span className="text-xs text-green-600 font-medium">
                      Online
                    </span>
                  </div>
                </div>
              )}
              {!sidebarCollapsed && (
                <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                  <MoreVertIcon fontSize="small" />
                </button>
              )}
              {sidebarCollapsed && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-4 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-50 shadow-lg">
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-900 rotate-45" />
                  <div className="font-medium">Dr. Exemplo</div>
                  <div className="text-xs text-gray-300 mt-1">Administrador • Online</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main content */}
      <div
        className={cn(
          "transition-all duration-300 flex flex-col min-h-screen w-full"
        )}
      >
        {/* Top header */}
        <header className="bg-white/80 backdrop-blur-xl border-b border-gray-200/50 w-full">
          <div className="flex items-center justify-between h-20 px-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="p-3 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-xl transition-all duration-200 lg:hidden"
              >
                <MenuIcon fontSize="medium" />
              </button>

              {/* Breadcrumb */}
              <div className="hidden md:flex items-center space-x-2 text-sm">
                <span className="text-gray-500">Clínica SaaS</span>
                <ChevronRightIcon fontSize="small" className="text-gray-400" />
                <span className="text-gray-900 font-medium">
                  {navigation.find((item) => item.href === location.pathname)
                    ?.name || "Dashboard"}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {/* Notifications */}
              <button className="p-3 text-gray-500 hover:text-yellow-600 hover:bg-yellow-50 rounded-xl transition-all duration-200 relative group">
                <NotificationsIcon fontSize="small" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-gray-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Notificações
                </div>
              </button>

              {/* Settings */}
              <button
                onClick={toggleTheme}
                className="p-3 text-gray-500 hover:text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-800 rounded-xl transition-all duration-200 relative group"
              >
                {theme === "light" ? (
                  <Brightness4Icon fontSize="small" />
                ) : (
                  <Brightness7Icon fontSize="small" />
                )}
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-gray-900 dark:bg-gray-200 text-white dark:text-gray-900 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Alternar Tema
                </div>
              </button>
              <button className="p-3 text-gray-500 hover:text-yellow-600 hover:bg-yellow-50 dark:hover:bg-yellow-800 rounded-xl transition-all duration-200 relative group">
                <SettingsIcon fontSize="small" />
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 px-2 py-1 bg-gray-900 dark:bg-gray-200 text-white dark:text-gray-900 text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  Configurações
                </div>
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto scrollbar-hide">
          <div className="max-w-7xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
