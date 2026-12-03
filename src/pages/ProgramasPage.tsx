import { Terminal, Package, Database, Server, Cpu, Wifi } from 'lucide-react';

const programs = [
  { name: 'Node.js', version: 'v26.12.1', category: 'Runtime', status: 'Ativo', icon: Cpu, color: 'text-[#D4A017]' },
  { name: 'Python', version: '3.14.9', category: 'Runtime', status: 'Ativo', icon: Terminal, color: 'text-[#3D1C7A]' },
  { name: 'Docker', version: 'Engine', category: 'Container', status: 'Ativo', icon: Package, color: 'text-[#B8860B]' },
  { name: 'Docker Compose', version: 'v2', category: 'Container', status: 'Ativo', icon: Package, color: 'text-[#B8860B]' },
  { name: 'Hermes Agent', version: 'v0.23.1', category: 'Aplicação', status: 'Ativo', icon: Terminal, color: 'text-[#D4A017]' },
  { name: 'Nginx', version: '1.25', category: 'Servidor', status: 'Ativo', icon: Server, color: 'text-[#3D1C7A]' },
  { name: 'Traefik', version: 'v2', category: 'Proxy', status: 'Ativo', icon: Wifi, color: 'text-[#3D1C7A]' },
  { name: 'PostgreSQL', version: '17', category: 'Banco de Dados', status: 'Ativo', icon: Database, color: 'text-[#B8860B]' },
  { name: 'Redis', version: '7', category: 'Cache', status: 'Ativo', icon: Database, color: 'text-[#8A2BE2]' },
];

const containers = [
  { name: 'xdigital-paperclip', status: 'Up 13 hours', ports: '3100', color: 'text-[#10B981]' },
  { name: 'xdigital-habblaud', status: 'Up 14 hours', ports: '4747', color: 'text-[#10B981]' },
  { name: 'xdigital-devstore-bridge', status: 'Up 21 hours', ports: '18081', color: 'text-[#10B981]' },
  { name: 'xdigital-cs-bridge', status: 'Up 11 hours', ports: '18080', color: 'text-[#10B981]' },
  { name: 'xdigital-habblaud-adapter', status: 'Up 34 hours', ports: '8086', color: 'text-[#10B981]' },
  { name: 'xdigital-mia-gateway', status: 'Up 2 days', ports: '8084, 8085', color: 'text-[#10B981]' },
  { name: 'xdigital-dashboard', status: 'Up 10 minutes', ports: '80', color: 'text-[#10B981]' },
  { name: 'xdigital-n8n', status: 'Up 2 days', ports: '5678', color: 'text-[#10B981]' },
  { name: 'xdigital-redis', status: 'Up 2 days', ports: '6379', color: 'text-[#10B981]' },
  { name: 'xdigital-postgres', status: 'Up 2 days', ports: '5432', color: 'text-[#10B981]' },
];

export default function ProgramasPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white text-shadow mb-2">Programas Instalados — VPS</h1>
        <p className="text-[#94A3B8]/80">Software instalado no servidor 189.24.4.149 e containers Docker ativos</p>
      </div>

      <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
        <h2 className="text-lg font-bold text-white mb-6">Software Instalado no Sistema</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {programs.map((prog) => (
            <div key={prog.name} className="bg-[#1A0A2E] p-4 rounded-lg border border-[#1E0F35]/30">
              <div className="flex items-center gap-3 mb-2">
                <div className={`w-8 h-8 rounded-lg ${prog.color.includes('#D4A017') ? 'bg-[#D4A017]' : prog.color.includes('#3D1C7A') ? 'bg-[#3D1C7A]' : 'bg-[#8A2BE2]'} flex items-center justify-center`}>
                  <prog.icon className="w-4 h-4" />
                </div>
                <span className={`text-xs font-bold ${prog.color}`}>{prog.status}</span>
              </div>
              <h4 className="text-sm font-bold text-white">{prog.name}</h4>
              <p className="text-xs text-[#94A3B8]/70">{prog.version} — {prog.category}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
        <h2 className="text-lg font-bold text-white mb-6">Containers Docker Ativos</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1E0F35]/30">
                <th className="pb-3 text-xs text-[#94A3B8]/60 uppercase font-bold">Container</th>
                <th className="pb-3 text-xs text-[#94A3B8]/60 uppercase font-bold">Status</th>
                <th className="pb-3 text-xs text-[#94A3B8]/60 uppercase font-bold">Portas</th>
              </tr>
            </thead>
            <tbody>
              {containers.map((c) => (
                <tr key={c.name} className="border-b border-[#1E0F35]/20 hover:bg-[#1A0A2E]/30 transition-all">
                  <td className="py-3 text-sm font-mono text-white">{c.name}</td>
                  <td className="py-3 text-sm">
                    <span className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                      <span className="text-[#10B981] font-bold text-xs">{c.status}</span>
                    </span>
                  </td>
                  <td className="py-3 text-sm font-mono text-[#94A3B8]">{c.ports}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
          <h3 className="text-lg font-bold text-white mb-4">Recursos do Sistema</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-[#94A3B8]">CPU</span>
              <span className="text-sm font-mono text-white">4 núcleos</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-[#94A3B8]">Memória RAM</span>
              <span className="text-sm font-mono text-white">15 GB total</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-[#1E0F35]/30 pt-4">
              <span className="text-sm text-[#94A3B8]">Uso de memória</span>
              <span className="text-sm font-mono text-[#D4A017]">6.5 GB (43%)</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-[#94A3B8]">Uso de disco</span>
              <span className="text-sm font-mono text-[#3D1C7A]">83 GB / 193 GB (43%)</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-[#94A3B8]">Uptime</span>
              <span className="text-sm font-mono text-white">6 dias, 17h</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-[#94A3B8]">Load average</span>
              <span className="text-sm font-mono text-[#94A3B8]">0.81, 0.80, 0.77</span>
            </div>
          </div>
        </div>

        <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
          <h3 className="text-lg font-bold text-white mb-4">Rede Docker</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-[#1E0F35]/30 last:border-0">
              <span className="text-sm text-[#94A3B8]">Rede principal</span>
              <span className="text-sm font-mono text-white">x-digital</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#1E0F35]/30 last:border-0">
              <span className="text-sm text-[#94A3B8]">Sub-rede</span>
              <span className="text-sm font-mono text-white">172.16.1.0/24</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#1E0F35]/30 last:border-0">
              <span className="text-sm text-[#94A3B8]">Containers na rede</span>
              <span className="text-sm font-mono text-[#10B981]">27 ativos</span>
            </div>
            <div className="flex items-center justify-between py-2 last:border-0">
              <span className="text-sm text-[#94A3B8]">DNS interno</span>
              <span className="text-sm font-mono text-white">sslip.io</span>
            </div>
          </div>
        </div>

        <div className="bg-[#1E0F35] p-6 rounded-xl border border-[#1E0F35]/50">
          <h3 className="text-lg font-bold text-white mb-4">Informações do Hermes</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-[#1E0F35]/30 last:border-0">
              <span className="text-sm text-[#94A3B8]">Versão</span>
              <span className="text-sm font-mono text-white">v0.23.1</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#1E0F35]/30 last:border-0">
              <span className="text-sm text-[#94A3B8]">Modelo default</span>
              <span className="text-sm font-mono text-white">Nemotron 3.5 Super VL</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#1E0F35]/30 last:border-0">
              <span className="text-sm text-[#94A3B8]">Provider</span>
              <span className="text-sm font-mono text-white">NVIDIA / OpenRouter</span>
            </div>
            <div className="flex items-center justify-between py-2 last:border-0">
              <span className="text-sm text-[#94A3B8]">Usuário</span>
              <span className="text-sm font-mono text-white">hermes (uid 10000)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
