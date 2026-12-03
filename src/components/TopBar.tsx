import { useState } from 'react';
import { Bell, Menu, Search, Mail, AlertCircle, CheckCircle, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const notifications = [
  { id: '1', title: 'Novo contato via WhatsApp', subtitle: 'Cliente DevStore aguardando resposta', time: '10 min', type: 'message', read: false },
  { id: '2', title: 'Container xdigital-api reiniciado', subtitle: 'Status: saudável', time: '2 h', type: 'system', read: true },
  { id: '3', title: 'Alerta de disco: 83% utilizado', subtitle: 'Partição principal da VPS', time: '5 h', type: 'warning', read: false },
  { id: '4', title: 'Backup concluído com sucesso', subtitle: 'EspoCRM + Chatwoot', time: '1 d', type: 'success', read: true },
];

const typeColors: Record<string, string> = {
  message: '#D4A017',
  system: '#3D1C7A',
  warning: '#8A2BE2',
  success: '#B8860B',
};

const typeIcons: Record<string, any> = {
  message: Mail,
  system: AlertCircle,
  warning: AlertCircle,
  success: CheckCircle,
};

export function TopBar() {
  const [openNotifications, setOpenNotifications] = useState(false);
  const { user, logout } = useAuth();
  const userName = user?.name || 'Usuário';
  const userRole = user?.role || '';
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="h-16 bg-[#1A0A2E] border-b border-[#1E0F35] flex items-center justify-between px-6 shrink-0 z-20">
      <div className="flex items-center gap-4">
        <button className="#1A0A2E p-2 rounded-lg hover:bg-[#1E0F35]/50 text-[#94A3B8]">
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex-1 max-w-2xl relative">
          <div className="absolute left-3 top-2.5 text-[#94A3B8]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Buscar no dashboard..."
            className="w-full pl-10 pr-4 py-2 border border-[#1E0F35]/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#D4A017]/50 focus:border-transparent bg-transparent text-white placeholder-[#94A3B8]/40"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setOpenNotifications(!openNotifications)}
          className="#1A0A2E p-2 rounded-lg hover:bg-[#1E0F35]/50 text-[#94A3B8] relative"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#3D1C7A] border-2 border-[#1A0A2E]"></span>
          )}
        </button>

        {openNotifications ? (
          <div className="absolute right-0 top-16 w-80 bg-[#0F0F15] border border-[#1E0F35] rounded-xl shadow-2xl z-50 py-2">
            <div className="px-4 py-2 border-b border-[#1E0F35]/40">
              <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Notificações</h3>
            </div>
            <div className="max-h-60 overflow-y-auto">
              {notifications.map((n) => {
                const Icon = typeIcons[n.type];
                return (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 px-4 py-3 cursor-pointer hover:bg-[#1E0F35]/40 transition-colors border-b border-[#1E0F35]/20 last:border-0 ${!n.read ? 'bg-[#D4A017]/10' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded bg-[#1E0F35] flex items-center justify-center text-xs ${typeColors[n.type]}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{n.title}</p>
                      <p className="text-xs text-[#94A3B8] truncate">{n.subtitle}</p>
                      <p className="text-xs text-[#D4A017]/60 mt-1">{n.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="px-4 py-2 border-t border-[#1E0F35]/40">
              <button
                onClick={() => setOpenNotifications(false)}
                className="w-full text-xs text-[#D4A017] font-medium hover:text-white transition-colors py-2"
              >
                Ver todas as notificações
              </button>
            </div>
          </div>
        ) : null}

        <div className="hidden md:flex items-center gap-3 px-4 py-3 rounded-xl bg-[#1E0F35]/50 border border-[#1E0F35]/30">
          <div className="w-8 h-8 rounded-full bg-[#D4A017] flex items-center justify-center text-[#1A0A2E] text-xs font-bold shadow-[0_0_10px_rgba(95,158,160,0.5)]">
            {userName.charAt(0)}
          </div>
          <div className="flex flex-col items-end">
            <p className="text-sm font-semibold text-white">{userName}</p>
            <p className="text-xs text-[#D4A017]">{userRole}</p>
          </div>
          <button onClick={() => logout()} className="p-2 text-[#94A3B8] hover:text-[#3D1C7A] transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>

        <div className="md:hidden">
          <button onClick={() => logout()} className="p-2 text-[#94A3B8] hover:text-[#3D1C7A] transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
