
const TIEXPRESS_AGENTS = [
  { name: 'Roberto', role: 'Diretor TIExpress', status: 'verifying' },
  { name: 'Patricia', role: 'Gerente Operações TIExpress', status: 'verifying' },
  { name: 'Fernanda', role: 'Suporte N1 TIExpress', status: 'verifying' },
];

export default function OrganogramaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white text-shadow mb-2">Organograma da X Digital</h1>
        <p className="text-[#94A3B8]/80">Hierarquia organizacional — do Presidente ao último nível operacional</p>
      </div>

      {/* Nível 0 - Presidente */}
      <div className="flex justify-center mb-12">
        <div className="bg-gradient-to-r from-[#FFD700] to-[#D2691E] p-4 rounded-xl text-[#0A0A0F] shadow-[0_0_20px_rgba(255,215,0,0.4)] border border-[#FFD700]/30 max-w-xs">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#00008B]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#0A0A0F]">NÍVEL 0 — PRESIDÊNCIA</span>
          </div>
          <h3 className="text-xl font-bold text-[#0A0A0F]">Kleber Siqueira</h3>
          <p className="text-sm text-[#0A0A0F]/80 font-medium">Presidente — X Digital</p>
        </div>
      </div>

      {/* Nível 1 - CEO de IA */}
      <div className="flex justify-center mb-12">
        <div className="bg-[#5F9EA0]/20 p-4 rounded-xl text-white border border-[#5F9EA0]/30 shadow-[0_0_15px_rgba(95,158,160,0.3)] max-w-xs">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#5F9EA0]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9EA0]">NÍVEL 1 — EXECUTIVO</span>
          </div>
          <h3 className="text-xl font-bold text-white">Jobs</h3>
          <p className="text-sm text-white/80 font-medium">CEO de IA</p>
          <p className="text-xs text-[#94A3B8]/60 mt-2">Todos os C-levels respondem a Jobs</p>
        </div>
      </div>

      {/* Nível 2 - Unidades e Departamentos */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
        {[
          { name: 'AURA', role: 'Diretora CS', level: 2, color: '#D2691E' },
          { name: 'DevStore', role: 'Software Gestão', level: 2, color: '#5F9EA0' },
          { name: 'TIExpress', role: 'Suporte Técnico', level: 2, color: '#5F9EA0' },
          { name: 'Nexus', role: 'Segurança/ESG', level: 2, color: '#5F9EA0' },
          { name: 'Neuraxis', role: 'IA', level: 2, color: '#5F9EA0' },
          { name: 'Ilusion', role: 'Comunicação', level: 2, color: '#5F9EA0' },
        ].map((unit) => (
          <div key={unit.name} className="bg-[#1A1A2E] p-4 rounded-xl border border-[#1A1A2E]/50 hover:border-[#5F9EA0]/40 transition-all text-center">
            <div className="flex items-center gap-2 justify-center mb-1">
              <div className={`w-2 h-2 rounded-full ${unit.color.includes('#5F9EA0') ? 'bg-[#5F9EA0]' : 'bg-[#D2691E]'}`} />
              <span className="text-xs font-bold uppercase tracking-wider text-[#94A3B8]">NÍVEL 2</span>
            </div>
            <h3 className="text-sm font-bold text-white">{unit.name}</h3>
            <p className="text-xs text-[#94A3B8]">{unit.role}</p>
          </div>
        ))}
      </div>

      {/* Nível 3 - Agentes CS */}
      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-[#D2691E]" />
          <h3 className="text-lg font-bold text-white">Equipe Customer Success — reporta à AURA</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {TIEXPRESS_AGENTS.map((agent) => (
            <div key={agent.name} className="bg-[#0A0A0F] p-4 rounded-lg border border-[#1A1A2E]/30 text-center">
              <div className="flex items-center gap-2 justify-center mb-1">
                <span className={`w-2 h-2 rounded-full ${agent.status === 'verifying' ? 'bg-[#D2691E]/50' : 'bg-[#10B981]/50'}`} />
                <span className={`text-xs font-bold ${agent.status === 'verifying' ? 'text-[#D2691E]' : 'text-[#10B981]'}`}>
                  {agent.status === 'verifying' ? 'Verificando' : 'Ativo'}
                </span>
              </div>
              <h4 className="text-sm font-bold text-white">{agent.name}</h4>
              <p className="text-xs text-[#94A3B8]">{agent.role}</p>
            </div>
          ))}
          {[
            { name: 'Galvin', role: 'Agente CS' },
            { name: 'Blackmore', role: 'Agente CS' },
            { name: 'Chatwoot Manager', role: 'Agente CS' },
            { name: 'CRM Manager', role: 'Agente CS' },
          ].map((agent) => (
            <div key={agent.name} className="bg-[#0A0A0F] p-4 rounded-lg border border-[#1A1A2E]/30 text-center">
              <div className="flex items-center gap-2 justify-center mb-1">
                <span className="w-2 h-2 rounded-full bg-[#10B981]/50" />
                <span className="text-xs font-bold text-[#10B981]">Ativo</span>
              </div>
              <h4 className="text-sm font-bold text-white">{agent.name}</h4>
              <p className="text-xs text-[#94A3B8]">{agent.role}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <h2 className="text-lg font-bold text-white mb-6">Legenda de Status</h2>
        <div className="flex gap-6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#D2691E]" />
            <span className="text-sm text-[#94A3B8]">Verificando (pendente de confirmação)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#10B981]" />
            <span className="text-sm text-[#94A3B8]">Pronto / Operacional</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#EF4444]" />
            <span className="text-sm text-[#94A3B8]">Offline / Inativo</span>
          </div>
        </div>
      </div>
    </div>
  );
}
