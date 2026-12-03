import { DollarSign, Users, Layers, Activity, Monitor, Terminal, Link, Database, Shield, Globe, LayoutGrid } from 'lucide-react';

const stats = [
  { label: 'CPU', value: '40.7%', change: '+0%', trend: 'stable', icon: Monitor, color: 'text-[#D4A017]' },
  { label: 'Memória Hermes', value: '1.1 GB / 15 GB', change: '+0%', trend: 'stable', icon: Activity, color: 'text-[#3D1C7A]' },
  { label: 'Disco VPS', value: '83 GB / 193 GB', change: '+1%', trend: 'up', icon: Terminal, color: 'text-[#8A2BE2]' },
  { label: 'Containers', value: '40 ativos', change: '+0%', trend: 'stable', icon: Layers, color: 'text-[#D4A017]' },
  { label: 'Agentes', value: '123 operacionais', change: '+0%', trend: 'stable', icon: Users, color: 'text-[#8A2BE2]' },
  { label: 'Skills', value: '497 instaladas', change: '+0%', trend: 'stable', icon: DollarSign, color: 'text-[#3D1C7A]' },
];

const accessLinks = [
  { label: 'Hermes Agent', url: 'https://hermes-agent.xdigital.cloud', icon: Shield, color: 'text-[#D4A017]' },
  { label: 'Dashboard Hermes', url: 'https://dashboard.189.24.4.149.sslip.io', icon: LayoutGrid, color: 'text-[#3D1C7A]' },
  { label: 'Paperclip', url: 'https://paperclip.189.24.4.149.sslip.io', icon: Database, color: 'text-[#8A2BE2]' },
  { label: 'EspoCRM (CRM)', url: 'https://crm.xdigital.cloud', icon: Globe, color: 'text-[#D4A017]' },
  { label: 'Chatwoot (Atendimento)', url: 'https://atendimento.xdigital.cloud', icon: Globe, color: 'text-[#3D1C7A]' },
  { label: 'n8n (Automação)', url: 'https://automacao.xdigital.cloud', icon: Globe, color: 'text-[#8A2BE2]' },
  { label: 'Uptime Kuma (Monitoramento)', url: 'https://monitoramento.xdigital.cloud', icon: Globe, color: 'text-[#D4A017]' },
  { label: 'Outline (Docs)', url: 'https://docs.xdigital.cloud', icon: Globe, color: 'text-[#3D1C7A]' },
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
          <div key={stat.label} className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50 hover:border-[#D4A017]/40 transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">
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
        <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
          <h2 className="text-lg font-bold text-white mb-6">Status do Sistema</h2>
          <div className="space-y-4">
            {['Uptime', 'Load Average', 'Versão Node', 'Versão Python', 'Usuário Hermes'].map((item, i) => (
              <div key={item} className="flex justify-between items-center py-2 border-b border-[#1E0F35]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">{item}</span>
                <span className="text-sm font-mono text-white">{['6 dias 17h', '0.81, 0.80, 0.77', 'v26.12.1', '3.14.9', 'hermes (uid 10000)'][i]}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
          <h2 className="text-lg font-bold text-white mb-6">Infraestrutura Docker</h2>
          <div className="space-y-4">
            {[
              { label: 'Rede Docker', value: 'x-digital (ativa)', color: 'text-[#10B981]' },
              { label: 'Containers saudáveis', value: '40 / 40', color: 'text-[#10B981]' },
              { label: 'Traefik', value: 'Ativo — HTTPS/Let\'s Encrypt', color: 'text-[#10B981]' },
              { label: 'Paperclip', value: 'xdigital-paperclip — rodando', color: 'text-[#10B981]' },
            ].map((item) => (
              <div key={item.label} className="flex justify-between items-center py-2 border-b border-[#1E0F35]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">{item.label}</span>
                <span className={`text-sm font-mono ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
          <h2 className="text-lg font-bold text-white mb-6">Links de Acesso X Digital</h2>
          <div className="space-y-3">
            {accessLinks.map((item) => (
              <a
                key={item.label}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border border-[#1E0F35]/50 hover:border-[#D4A017]/40 hover:bg-[#1E0F35]/30 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017] group-hover:text-[#D4A017] transition-colors">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium text-white">{item.label}</span>
                </div>
                <Link className="w-4 h-4 text-[#94A3B8]/50 group-hover:text-[#D4A017] transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
        <h2 className="text-lg font-bold text-white mb-6">Métricas em Tempo Real</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#1E0F35]/50 p-4 rounded-lg border border-[#D4A017]/30 overflow-hidden">
            <p className="text-xs text-[#94A3B8]/60 uppercase mb-2">Uso de Memória Hermes</p>
            <div className="w-full bg-[#1E0F35] h-4 rounded-full border border-[#D4A017]/30 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#D4A017] to-[#3D1C7A] w-[7%]" />
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span className="text-[#94A3B8]">1.1 GB</span>
              <span className="text-white">15 GB total</span>
            </div>
            <p className="text-xs text-[#94A3B8]/60 mt-2">Container: hermes-agent-lhd6-hermes-agent-1</p>
          </div>
          <div className="bg-[#1E0F35]/50 p-4 rounded-lg border border-[#D4A017]/30 overflow-hidden">
            <p className="text-xs text-[#94A3B8]/60 uppercase mb-2">Uso de CPU Hermes</p>
            <div className="w-full bg-[#1E0F35] h-4 rounded-full border border-[#D4A017]/30 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#D4A017] to-[#8A2BE2] w-[41%]" />
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span className="text-[#94A3B8]">40.7%</span>
              <span className="text-white">CPU utilization</span>
            </div>
          </div>
          <div className="bg-[#1E0F35]/50 p-4 rounded-lg border border-[#D4A017]/30 overflow-hidden">
            <p className="text-xs text-[#94A3B8]/60 uppercase mb-2">Memória VPS Total</p>
            <div className="w-full bg-[#1E0F35] h-4 rounded-full border border-[#D4A017]/30 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#D4A017] to-[#3D1C7A] w-[38%]" />
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span className="text-[#94A3B8]">6.0 GB</span>
              <span className="text-white">15 GB total</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
