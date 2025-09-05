import React from "react";
import { Card, CardHeader, CardContent } from "../components/ui";
import { useColors } from "../hooks/useColors";

const Dashboard: React.FC = () => {
  const colors = useColors();
  
  // Dados mockados para demonstração
  const stats = {
    todayAppointments: { total: 12, completed: 8, pending: 3, cancelled: 1 },
    todayRevenue: 2450.0,
    monthlyRevenue: 18750.0,
    activePatients: 156,
  };

  const upcomingAppointments = [
    {
      id: "1",
      time: "09:00",
      patient: "Maria Silva",
      service: "Consulta",
      status: "scheduled",
    },
    {
      id: "2",
      time: "10:30",
      patient: "João Santos",
      service: "Retorno",
      status: "scheduled",
    },
    {
      id: "3",
      time: "14:00",
      patient: "Ana Costa",
      service: "Procedimento",
      status: "scheduled",
    },
    {
      id: "4",
      time: "15:30",
      patient: "Carlos Lima",
      service: "Consulta",
      status: "scheduled",
    },
  ];

  const recentPayments = [
    {
      id: "1",
      patient: "Maria Silva",
      amount: 250.0,
      method: "Pix",
      time: "08:45",
    },
    {
      id: "2",
      patient: "João Santos",
      amount: 180.0,
      method: "Cartão",
      time: "10:15",
    },
    {
      id: "3",
      patient: "Ana Costa",
      amount: 320.0,
      method: "Dinheiro",
      time: "11:30",
    },
  ];

  const alerts = [
    {
      id: "1",
      type: "warning",
      message: "3 pacientes aguardando confirmação de agendamento",
    },
    { id: "2", type: "info", message: "Lembrete: Reunião de equipe às 18h" },
  ];

  return (
    <div className="space-y-4 sm:space-y-6 prose prose-headings:font-forum prose-p:text-gray-600 max-w-none">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Bem-vindo de volta! Aqui está o resumo do seu dia.
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">Hoje</p>
          <p className="text-lg font-semibold text-gray-900">
            {new Date().toLocaleDateString("pt-BR", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Card className="bg-gradient-to-br from-brand-50 to-brand-100 border-brand-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-brand-600">
                  Agendamentos Hoje
                </p>
                <p className="text-3xl font-bold text-brand-900">
                  {stats.todayAppointments.total}
                </p>
                <p className="text-xs text-brand-600 mt-1">
                  {stats.todayAppointments.completed} concluídos,{" "}
                  {stats.todayAppointments.pending} pendentes
                </p>
              </div>
              <div className="p-3 bg-brand-200 rounded-full">
                <svg
                  className="w-6 h-6 text-brand-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card 
          className="border-0"
          style={{
            background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)'
          }}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-white">
                  Receita Hoje
                </p>
                <p className="text-3xl font-bold text-white">
                  R${" "}
                  {stats.todayRevenue.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </p>
                <p className="text-xs text-white/80 mt-1">
                  Meta: R$ 3.000,00
                </p>
              </div>
              <div 
                className="p-3 rounded-full"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)'
                }}
              >
                <svg
                  className="w-6 h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                  />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">
                  Receita Mensal
                </p>
                <p className="text-3xl font-bold text-green-900">
                  R${" "}
                  {stats.monthlyRevenue.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </p>
                <p className="text-xs text-green-600 mt-1">
                  +12% vs mês anterior
                </p>
              </div>
              <div className="p-3 bg-green-200 rounded-full">
                <svg
                  className="w-6 h-6 text-green-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Pacientes Ativos
                </p>
                <p className="text-3xl font-bold text-gray-900">
                  {stats.activePatients}
                </p>
                <p className="text-xs text-gray-600 mt-1">
                  +5 novos este mês
                </p>
              </div>
              <div className="p-3 bg-gray-200 rounded-full">
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                  />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Próximos Agendamentos */}
        <Card>
          <CardHeader
            title="Próximos Agendamentos"
            subtitle="Agenda do dia"
            className="prose-headings:font-forum"
          />
          <CardContent>
            <div className="space-y-4">
              {upcomingAppointments.map((appointment) => (
                <div
                  key={appointment.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brand-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {appointment.patient}
                      </p>
                      <p className="text-sm text-gray-600">
                        {appointment.service}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-gray-900">
                      {appointment.time}
                    </p>
                    <span 
                      className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white"
                      style={{
                        background: 'linear-gradient(135deg, #F2DB96 0%, #CC990C 100%)'
                      }}
                    >
                      Agendado
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Pagamentos Recentes */}
        <Card>
          <CardHeader
            title="Pagamentos Recentes"
            subtitle="Últimas transações"
            className="prose-headings:font-forum"
          />
          <CardContent>
            <div className="space-y-4">
              {recentPayments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-green-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {payment.patient}
                      </p>
                      <p className="text-sm text-gray-600">
                        {payment.method} • {payment.time}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-green-600">
                      +R${" "}
                      {payment.amount.toLocaleString("pt-BR", {
                        minimumFractionDigits: 2,
                      })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertas */}
      {alerts.length > 0 && (
        <Card>
          <CardHeader
            title="Alertas e Notificações"
            className="prose-headings:font-forum"
          />
          <CardContent>
            <div className="space-y-3">
              {alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-start space-x-3 p-3 rounded-lg ${
                    alert.type === "warning"
                      ? "bg-yellow-50 border border-yellow-200"
                      : alert.type === "info"
                      ? "bg-blue-50 border border-blue-200"
                      : "bg-red-50 border border-red-200"
                  }`}
                >
                  <div
                    className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                      alert.type === "warning"
                        ? "bg-yellow-500"
                        : alert.type === "info"
                        ? "bg-blue-500"
                        : "bg-red-500"
                    }`}
                  >
                    <svg
                      className="w-3 h-3 text-white"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <p
                    className={`text-sm ${
                      alert.type === "warning"
                        ? "text-yellow-800"
                        : alert.type === "info"
                        ? "text-blue-800"
                        : "text-red-800"
                    }`}
                  >
                    {alert.message}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Dashboard;
