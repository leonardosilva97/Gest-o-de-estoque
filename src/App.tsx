import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import Agendamentos from './pages/Agendamentos';
import Pacientes from './pages/Pacientes';
import Prontuario from './pages/Prontuario';
import HistoricoFinanceiro from './pages/HistoricoFinanceiro';
import Financeiro from './pages/Financeiro';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}> 
          <Route index element={<Dashboard />} />
          <Route path="agendamentos" element={<Agendamentos />} />
          <Route path="pacientes" element={<Pacientes />} />
          <Route path="prontuario" element={<Prontuario />} />
          <Route path="historico-financeiro/:id" element={<HistoricoFinanceiro />} />
          <Route path="financeiro" element={<Financeiro />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
