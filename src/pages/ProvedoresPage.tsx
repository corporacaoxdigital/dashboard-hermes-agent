import { Terminal, ShieldCheck, Monitor } from 'lucide-react';

const providers = [
  {
    name: 'NVIDIA Nemotron',
    model: 'nemotron-3.5-super-vl-120b-a12b',
    provider: 'nvidia',
    endpoint: 'integrate.api.nvidia.com/v1',
    status: 'Ativo — Default',
    role: 'Qualidade (primeira escolha)',
    cost: 'Médio',
    latency: '~1.2s',
    icon: Monitor,
    color: 'text-[#D4A017]',
  },
  {
    name: 'NVIDIA Kimi',
    model: 'moonshotai/kimi-k3.1-pro',
    provider: 'nvidia',
    endpoint: 'integrate.api.nvidia.com/v1',
    status: 'Ativo — Fallback',
    role: 'Fallback / Custo otimizado',
    cost: 'Baixo',
    latency: '~0.8s',
    icon: Terminal,
    color: 'text-[#3D1C7A]',
  },
  {
    name: 'NVIDIA Nemotron VL',
    model: 'nvidia/nemotron-3.5-super-vl:free',
    provider: 'nvidia',
    endpoint: 'integrate.api.nvidia.com/v1',
    status: 'Disponível',
    role: 'Visão computacional (VL)',
    cost: 'Grátis',
    latency: '~1.5s',
    icon: ShieldCheck,
    color: 'text-[#10B981]',
  },
];

const models = [
  { name: 'nemotron-3.5-super-vl-120b-a12b', provider: 'nvidia', type: 'Chat/Visão', context: '128k', status: 'Ativo' },
  { name: 'moonshotai/kimi-k3.1-pro', provider: 'nvidia', type: 'Chat', context: '128k', status: 'Ativo' },
  { name: 'nvidia/nemotron-3.5-super-vl:free', provider: 'nvidia', type: 'Visão', context: '128k', status: 'Disponível' },
];

export default function ProvedoresPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white text-shadow mb-2">Provedores de IA</h1>
        <p className="text-[#94A3B8]/80">Modelos, provedores, status, custo e desempenho da camada de IA do Hermes</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {providers.map((provider) => (
          <div key={provider.name} className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50 hover:border-[#D4A017]/40 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className={`w-10 h-10 rounded-xl bg-[${provider.color.replace('text-','')}]/10 flex items-center justify-center text-[${provider.color}]`}>
                  <provider.icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{provider.name}</h3>
                  <p className="text-xs text-[#94A3B8]/70 uppercase tracking-wider">{provider.provider}</p>
                </div>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30">
                {provider.status === 'Ativo — Default' ? 'Padrão' : provider.status === 'Ativo — Fallback' ? 'Fallback' : 'Disponível'}
              </span>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between items-center py-1.5 border-b border-[#1A1A2E]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">Modelo</span>
                <span className="text-sm font-mono text-white">{provider.model}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-[#1A1A2E]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">Endpoint</span>
                <span className="text-sm font-mono text-[#94A3B8]">{provider.endpoint}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-[#1A1A2E]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">Função</span>
                <span className="text-sm text-white">{provider.role}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-[#1A1A2E]/30 last:border-0">
                <span className="text-sm text-[#94A3B8]">Custo</span>
                <span className="text-sm font-mono text-white">{provider.cost}</span>
              </div>
              <div className="flex justify-between items-center py-1.5 last:border-0">
                <span className="text-sm text-[#94A3B8]">Latência</span>
                <span className="text-sm font-mono text-white">{provider.latency}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <h2 className="text-lg font-bold text-white mb-6">Catálogo de Modelos Disponíveis</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1A1A2E]/30">
                <th className="pb-3 text-xs text-[#94A3B8]/60 uppercase font-bold">Modelo</th>
                <th className="pb-3 text-xs text-[#94A3B8]/60 uppercase font-bold">Provedor</th>
                <th className="pb-3 text-xs text-[#94A3B8]/60 uppercase font-bold">Tipo</th>
                <th className="pb-3 text-xs text-[#94A3B8]/60 uppercase font-bold">Contexto</th>
                <th className="pb-3 text-xs text-[#94A3B8]/60 uppercase font-bold">Status</th>
              </tr>
            </thead>
            <tbody>
              {models.map((model) => (
                <tr key={model.name} className="border-b border-[#1A1A2E]/20 hover:bg-[#0A0A0F]/30 transition-all">
                  <td className="py-3 text-sm font-mono text-white">{model.name}</td>
                  <td className="py-3 text-sm text-[#94A3B8]">{model.provider}</td>
                  <td className="py-3 text-sm text-[#94A3B8]">{model.type}</td>
                  <td className="py-3 text-sm font-mono text-[#C0C0C0]">{model.context}</td>
                  <td className="py-3 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${model.status === 'Ativo' ? 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30' : 'bg-[#3D1C7A]/20 text-[#3D1C7A] border-[#3D1C7A]/30'}`}>
                      {model.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#D4A017]/10 flex items-center justify-center text-[#D4A017]">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Configuração</h3>
              <p className="text-xs text-[#94A3B8]/70">config.yaml do Hermes</p>
            </div>
          </div>
          <div className="bg-[#0A0A0F] p-4 rounded-lg border border-[#1A1A2E]/30 overflow-x-auto">
            <pre className="text-xs text-[#C0C0C0]/70 overflow-x-auto">
{`model:
  provider: openrouter
  default: deepseek/deepseek-v4-flash-0731
  base_url: https://openrouter.ai/api/v1
  api_mode: chat_completions

fallback_providers:
  - provider: nvidia
    model: nvidia/nemotron-3.5-super-vl-120b-a12b
  - provider: nvidia
    model: moonshotai/kimi-k3.1-pro`}
            </pre>
          </div>
        </div>

        <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#3D1C7A]/10 flex items-center justify-center text-[#3D1C7A]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Segurança</h3>
              <p className="text-xs text-[#94A3B8]/70">Chaves e credenciais</p>
            </div>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-[#1A1A2E]/30 last:border-0">
              <span className="text-sm text-[#94A3B8]">GITHUB_TOKEN</span>
              <span className="text-xs font-mono text-[#94A3B8]">Configurado (escopo: repo)</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#1A1A2E]/30 last:border-0">
              <span className="text-sm text-[#94A3B8]">Hostinger API</span>
              <span className="text-xs font-mono text-[#94A3B8]">Configurado</span>
            </div>
            <div className="flex items-center justify-between py-2 last:border-0">
              <span className="text-sm text-[#94A3B8]">Google Drive</span>
              <span className="text-xs font-mono text-[#94A3B8]">Autenticado</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
