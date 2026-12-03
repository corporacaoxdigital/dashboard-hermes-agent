import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import DashboardPage from './pages/DashboardPage';
import AgentesPage from './pages/AgentesPage';
import OrganogramaPage from './pages/OrganogramaPage';
import ProvedoresPage from './pages/ProvedoresPage';
import AtendimentoPage from './pages/AtendimentoPage';
import ProgramasPage from './pages/ProgramasPage';
import LoginPage from './pages/LoginPage';
import RecuperarSenhaPage from './pages/RecuperarSenhaPage';
import { AuthProvider, useAuth } from './context/AuthContext';

const USER = {
  name: 'Kleber Siqueira',
  role: 'Presidente — X Digital',
};

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return null;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function AppShell() {
  const location = useLocation();

  return (
    <div className="flex h-screen bg-[#0A0A0F] text-white overflow-hidden">
      <Sidebar user={USER} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6 bg-[#0A0A0F]">
          <Routes location={location}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/agentes" element={<AgentesPage />} />
            <Route path="/organograma" element={<OrganogramaPage />} />
            <Route path="/provedores" element={<ProvedoresPage />} />
            <Route path="/atendimento" element={<AtendimentoPage />} />
            <Route path="/programas" element={<ProgramasPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/recuperar-senha" element={<RecuperarSenhaPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
          <Route
            path="/agentes"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
          <Route
            path="/organograma"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
          <Route
            path="/provedores"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
          <Route
            path="/atendimento"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
          <Route
            path="/programas"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
