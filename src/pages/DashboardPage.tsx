import { DollarSign, Users, Layers, Activity, Monitor, Terminal } from 'lucide-react';

const stats = [
  { label: 'CPU', value: '12%', change: '-3%', trend: 'down', icon: Monitor, color: 'text-[#5F9EA0]' },
  { label: 'Memória RAM', value: '6.5 GB / 15 GB', change: '+2%', trend: 'up', icon: Activity, color: 'text-[#D2691E]' },
  { label: 'Disco', value: '83 GB / 193 GB', change: '+1%', trend: 'up', icon: Terminal, color: 'text-[#FFD700]' },
  { label: 'Containers', value: '27 ativos', change: '+0%', trend: 'stable', icon: Layers, color: 'text-[#5F9EA0]' },
  { label: 'Agentes', value: '5 operacionais', change: '+0%', trend: 'stable', icon: Users, color: 'text-[#FFD700]' },
  { label: 'Skills', value: '497 instaladas', change: '+0%', trend: 'stable', icon: DollarSign, color: 'text-[#D2691E]' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Visão Geral — Hermes Agent</h1>
        <p className="text-[#94A3B8]/80">Sistema operacional da X Digital — Infraestrutura VPS + Agentes IA</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50 hover:border-[#5F9EA0]/40 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#5F9EA0]/10 flex items-center justify-center text-[#5F9EA0]">
                <stat.icon className="w-5 h-5" />
              </div>
              {stat.trend === 'down' ? (
                <span className="text-xs font-bold uppercase tracking-wider text-[#EF4444]">▼</span>
              ) : stat.trend === 'up' ? (
                <span className="text-xs font-bold uppercase tracking-wider text-[#10B981]">▲</span>
              ) : (
                <span className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">●</span>
              )}
            </div>
            <p className="text-xs text-[#94A3B8]/60 mb-1">{stat.label}</p>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white">{stat.value}</span>
              <span className={stat.change.startsWith('-') ? 'text-xs text-[#10B981]' : 'text-xs text-[#F59E0B]'}>
                {stat.change} vs. ontem
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
          <h2 className="text-lg font-bold text-white mb-6">Status do Sistema</h2>
          <div className="space-y-4">
            {['Uptime', 'Load Average', 'Versão Node', 'Versão Python', 'Usuário Hermes'].map((item, i) => (
              <div key={item} className="flex justify-between items-center py-2 border-b border-[#1A1A2E]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">{item}</span>
                <span className="text-sm font-mono text-white">{['6 dias 17h', '0.81, 0.80, 0.77', 'v26.12.1', '3.14.9', 'hermes (uid 10000)'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
          <h2 className="text-lg font-bold text-white mb-6">Infraestrutura Docker</h2>
          <div className="space-y-4">
            {[
              { label: 'Rede Docker', value: 'x-digital (ativa)', color: 'text-[#10B981]' },
              { label: 'Containers saudáveis', value: '27 / 27', color: 'text-[#10B981]' },
              { label: 'Traefik', value: 'Ativo — HTTPS/Let\'s Encrypt', color: 'text-[#10B981]' },
              { label: 'Paperclip', value: 'xdigital-paperclip — rodando', color: 'text-[#10B981]' },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center py-2 border-b border-[#1A1A2E]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">{item.label}</span>
                <span className={`text-sm font-mono ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
          <h2 className="text-lg font-bold text-white mb-6">Serviços X Digital</h2>
          <div className="space-y-4">
            {[
              { label: 'EspoCRM', status: 'Online', port: 'crm.xdigital.cloud' },
              { label: 'Chatwoot', status: 'Online', port: 'atendimento.xdigital.cloud' },
              { label: 'n8n', status: 'Online', port: 'automacao.xdigital.cloud' },
              { label: 'Uptime Kuma', status: 'Online', port: 'monitoramento.xdigital.cloud' },
              { label: 'Outline', status: 'Online', port: 'docs.xdigital.cloud' },
              { label: 'Authelia', status: 'Online', port: 'id.xdigital.cloud' },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center py-2 border-b border-[#1A1A2E]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">{item.label}</span>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                  <span className="text-xs font-mono text-white">{item.port}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <h2 className="text-lg font-bold text-white mb-6">Métricas em Tempo Real</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#1A1A2E]/50 p-4 rounded-lg border border-[#5F9EA0]/30 overflow-hidden">
            <p className="text-xs text-[#94A3B8]/60 uppercase mb-2">Uso de Memória</p>
            <div className="w-full bg-[#1A1A2E] h-4 rounded-full border border-[#5F9EA0]/30 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#5F9EA0] to-[#D2691E] w-[43%]" />
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span className="text-[#94A3B8]">6.5 GB</span>
              <span className="text-white">15 GB total</span>
            </div>
          </div>
          <div className="bg-[#1A1A2E]/50 p-4 rounded-lg border border-[#5F9EA0]/30 overflow-hidden">
            <p className="text-xs text-[#94A3B8]/60 uppercase mb-2">Uso de Disco</p>
            <div className="w-full bg-[#1A1A2E] h-4 rounded-full border border-[#5F9EA0]/30 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#5F9EA0] to-[#D2691E] w-[43%]" />
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span className="text-[#94A3B8]">83 GB</span>
              <span className="text-white">193 GB total</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
