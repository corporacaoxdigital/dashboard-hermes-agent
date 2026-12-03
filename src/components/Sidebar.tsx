import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bot, Users, Settings, LogOut, Monitor, Network, HelpCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { key: 'dashboard', label: 'Visão Geral', icon: Monitor },
  { key: 'agentes', label: 'Agentes & Skills', icon: Bot },
  { key: 'organograma', label: 'Organograma', icon: Network },
  { key: 'provedores', label: 'Provedores de IA', icon: HelpCircle },
  { key: 'atendimento', label: 'Atendimento', icon: Users },
  { key: 'programas', label: 'Programas VPS', icon: Settings },
];

export function Sidebar({ user }: { user: { name: string; role: string } }) {
  const [activePage, setActivePage] = useState<'dashboard' | 'agentes' | 'organograma' | 'provedores' | 'atendimento' | 'programas'>('dashboard');
  const navigate = useNavigate();
  const { logout } = useAuth();
  const userName = user.name;
  const userRole = user.role;

  const handleNavClick = (key: string) => {
    setActivePage(key as any);
    navigate(`/${key}`, { replace: true });
  };

  return (
    <aside className="w-72 bg-[#1A0A2E] text-white flex flex-col border-r border-[#1E0F35] shrink-0">
      <div className="p-6 flex items-center gap-2">
        <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center shadow-[0_0_15px_rgba(212,160,23,0.4)]">
          <img src="/logo-xdigital.jpg" alt="X Digital" className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight">X Digital</h1>
          <p className="text-xs text-[#D4A017]/70 uppercase tracking-wider">Hermes Agent</p>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-0.5">
        {navItems.map((item) => {
          const isActive = activePage === item.key;
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => handleNavClick(item.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-[#D4A017]/20 text-[#D4A017] border border-[#D4A017]/50 shadow-[0_0_10px_rgba(95,158,160,0.2)]'
                  : 'text-[#94A3B8]/80 hover:bg-[#1E0F35]/50 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="p-4 border-t border-[#1E0F35]">
        <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1E0F35]/50 border border-[#1E0F35]/30">
          <div className="w-8 h-8 rounded-full bg-[#D4A017] flex items-center justify-center text-[#1A0A2E] text-xs font-bold">
            {userName.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-white">{userName}</p>
            <p className="text-xs text-[#D4A017]">{userRole}</p>
          </div>
          <button
            onClick={() => logout()}
            className="ml-auto p-2 text-[#94A3B8] hover:text-[#3D1C7A] transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
