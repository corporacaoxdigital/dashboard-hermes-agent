
const companies = [
  {
    name: 'X Digital',
    slug: 'xdigital',
    role: 'ceo',
    agents: [
      { name: 'Hermes Agent', role: 'Orquestrador Central', status: 'ready', tasks: 0 },
      { name: 'Jobs (CEO IA)', role: 'CEO de IA', status: 'ready', tasks: 0 },
    ],
    skills: ['ANALISAR', 'CLASSIFICAR', 'SELECIONAR AGENTES', 'SELECIONAR SKILLS', 'PLANEJAR', 'DELEGAR', 'EXECUTAR', 'VALIDAR', 'ENTREGAR', 'REGISTRAR'],
  },
  {
    name: 'DevStore',
    slug: 'devstore',
    role: 'Software de gestão empresarial',
    agents: [
      { name: 'DevStore Agent', role: 'Desenvolvedor PDV', status: 'ready', tasks: 0 },
      { name: 'DevStore QA', role: 'Quality Assurance', status: 'ready', tasks: 0 },
    ],
    skills: ['PDV', 'Fiscal (NF-e/NFC-e)', 'Sincronização', 'TEF/PIX', 'Multiempresa'],
  },
  {
    name: 'TIExpress',
    slug: 'tiexpress',
    role: 'Suporte técnico remoto',
    agents: [
      { name: 'Roberto', role: 'Diretor TIExpress', status: 'verifying', tasks: 0 },
      { name: 'Patricia', role: 'Gerente Operações TIExpress', status: 'verifying', tasks: 0 },
      { name: 'Fernanda', role: 'Suporte N1 TIExpress', status: 'verifying', tasks: 0 },
    ],
    skills: ['Suporte remoto', 'Help desk', 'Gestão de chamados'],
  },
  {
    name: 'Neuraxis',
    slug: 'neuraxis',
    role: 'Produtos de inteligência artificial',
    agents: [],
    skills: ['DeepSeek Harness', 'Kimi', 'Nemotron', 'OpenRouter'],
  },
  {
    name: 'Nexus',
    slug: 'nexus',
    role: 'Segurança, saúde, ESG, planejamento',
    agents: [],
    skills: ['Segurança do trabalho', 'ESG', 'Melhoria de processos', 'Metodologias ágeis'],
  },
  {
    name: 'Ilusion',
    slug: 'ilusion',
    role: 'Comunicação, jornalismo, streaming',
    agents: [],
    skills: ['Gazeta Independente', 'Streaming', 'Produção de plataformas'],
  },
];

const statusColors: Record<string, string> = {
  ready: 'bg-[#10B981]/20 text-[#10B981] border-[#10B981]/30',
  verifying: 'bg-[#3D1C7A]/20 text-[#3D1C7A] border-[#3D1C7A]/30',
  offline: 'bg-[#EF4444]/20 text-[#EF4444] border-[#EF4444]/30',
};

export default function AgentesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white text-shadow mb-2">Agentes & Skills por Empresa</h1>
        <p className="text-[#94A3B8]/80">Hierarquia de agentes C-level e skills instaladas por unidade da X Digital</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {companies.map((company) => (
          <div key={company.slug} className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50 hover:border-[#D4A017]/40 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white">{company.name}</h2>
                <p className="text-xs text-[#94A3B8]/70 uppercase tracking-wider">{company.role}</p>
              </div>
              <span className="text-xs font-bold px-2 py-1 rounded bg-[#D4A017]/10 text-[#D4A017]">
                {company.agents.length} agentes
              </span>
            </div>

            <div className="space-y-3 mb-4">
              {company.agents.map((agent) => (
                <div key={agent.name} className="flex items-center justify-between py-2 border-b border-[#1A1A2E]/30 last:border-0">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${statusColors[agent.status]}`} />
                    <span className="text-sm font-medium text-white">{agent.name}</span>
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${statusColors[agent.status]}`}>
                    {agent.status === 'ready' ? 'Ativo' : agent.status === 'verifying' ? 'Verificando' : 'Offline'}
                  </span>
                </div>
              ))}
              {company.agents.length === 0 && (
                <div className="flex items-center py-3 text-center text-[#94A3B8]/50 text-sm italic">
                  Sem agentes atribuídos ainda
                </div>
              )}
            </div>

            <div className="bg-[#0A0A0F] p-3 rounded-lg border border-[#1A1A2E]/30">
              <h3 className="text-xs font-bold text-[#D4A017] uppercase mb-2">Skills</h3>
              <div className="flex flex-wrap gap-1">
                {company.skills.map((skill) => (
                  <span key={skill} className="px-2 py-1 text-xs bg-[#1A1A2E] border border-[#1A1A2E]/50 text-[#C0C0C0]/70 rounded">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <h2 className="text-lg font-bold text-white mb-6">Resumo por Status</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Ativos', count: 2, color: 'text-[#10B981]' },
            { label: 'Verificando', count: 3, color: 'text-[#3D1C7A]' },
            { label: 'Offline', count: 0, color: 'text-[#EF4444]' },
            { label: 'Total de Agentes', count: 5, color: 'text-[#D4A017]', big: true },
            { label: 'Total de Skills', count: 497, color: 'text-[#8A2BE2]', big: true },
            { label: 'Empresas', count: 6, color: 'text-[#C0C0C0]', big: true },
          ].map((item) => (
            <div key={item.label} className="p-4 bg-[#0A0A0F] rounded-lg border border-[#1A1A2E]/30">
              <p className="text-xs text-[#94A3B8]/60 uppercase mb-1">{item.label}</p>
              <span className={`text-2xl font-bold ${item.color}`}>{item.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
