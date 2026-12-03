const TIEXPRESS_AGENTS = [
  { name: 'Roberto', role: 'Diretor TIExpress', status: 'verifying', company: 'TIExpress' },
  { name: 'Patricia', role: 'Gerente Operações TIExpress', status: 'verifying', company: 'TIExpress' },
  { name: 'Fernanda', role: 'Suporte N1 TIExpress', status: 'verifying', company: 'TIExpress' },
];

const DEVSTORE_AGENTS = [
  { name: 'Turing', role: 'Agente Operacional', status: 'ready', company: 'DevStore' },
  { name: 'Lovelace', role: 'Agente Operacional', status: 'ready', company: 'DevStore' },
];

const NEXUS_AGENTS = [
  { name: 'Knuth', role: 'Agente Segurança/ESG', status: 'ready', company: 'Nexus' },
  { name: 'Dijkstra', role: 'Agente Melhoria de Processos', status: 'ready', company: 'Nexus' },
];

const NEURAXIS_AGENTS = [
  { name: 'McCarthy', role: 'Agente IA Produtos', status: 'ready', company: 'Neuraxis' },
  { name: 'Hopper', role: 'Agente IA Modelo', status: 'ready', company: 'Neuraxis' },
];

const ILUSION_AGENTS = [
  { name: 'Murrow', role: 'Agente Comunicação', status: 'ready', company: 'Ilusion' },
  { name: 'Cronkite', role: 'Agente Streaming', status: 'ready', company: 'Ilusion' },
];

type CLevel = { name: string; role: string; status: string };
type Agent = { name: string; role: string; status: string; company?: string };
type Setor = {
  name: string;
  head: string;        // Head do setor (responde ao C-Level)
  headReportsTo: string; // Nome do C-Level ao qual o head responde
  color: string;
  subsectors: string[];
};

const CLEVELS: CLevel[] = [
  { name: 'Wojcicki', role: 'CMO — Marketing', status: 'ready' },
  { name: 'Martinez', role: 'CLO — Jurídico / Compliance', status: 'ready' },
  { name: 'Warren', role: 'CFO — Financeiro', status: 'ready' },
  { name: 'Blackmore', role: 'Diretor CS — Customer Success', status: 'ready' },
  { name: 'Musk', role: 'CTO — Engenharia', status: 'ready' },
  { name: 'Galvin', role: 'Processos / PMO', status: 'ready' },
  { name: 'Jeff', role: 'COO — Operações', status: 'ready' },
  { name: 'Belfort', role: 'CCO — Comercial', status: 'ready' },
  { name: 'Grabiner', role: 'CHRO — RH / Pessoas', status: 'ready' },
];

const SETORES: Setor[] = [
  {
    name: 'Administrativo',
    head: 'Keynes',
    headReportsTo: 'Warren',
    color: '#FFD700',
    subsectors: ['Contábil', 'RH', 'Financeiro', 'Compras', 'Suprimentos', 'Auditoria'],
  },
  {
    name: 'Engenharia',
    head: 'Tesla',
    headReportsTo: 'Musk',
    color: '#5F9EA0',
    subsectors: ['Projetos', 'Processos', 'Infraestrutura', 'DevOps', 'Arquitetura'],
  },
  {
    name: 'Qualidade & Testes',
    head: 'Shewhart',
    headReportsTo: 'Galvin',
    color: '#FFD700',
    subsectors: ['Testes Automatizados', 'Testes Manuais', 'Garantia de Qualidade', 'Code Review', 'Cobertura de Código'],
  },
  {
    name: 'Segurança da Informação',
    head: 'Schneier',
    headReportsTo: 'Martinez',
    color: '#00008B',
    subsectors: ['Cibersegurança', 'Proteção de Dados', 'Acessos', 'Auditoria de Segurança', 'Resposta a Incidentes'],
  },
  {
    name: 'Customer Success',
    head: 'AURA',
    headReportsTo: 'Blackmore',
    color: '#D2691E',
    subsectors: ['Experiência do Usuário', 'Atendimento', 'Suporte ao Cliente', 'Retenção', 'Onboarding', 'CSAT'],
  },
  {
    name: 'Marketing & Comunicação',
    head: 'Ogilvy',
    headReportsTo: 'Wojcicki',
    color: '#00008B',
    subsectors: ['Marketing Digital', 'Comunicação Institucional', 'Conteúdo', 'Growth', 'Branding', 'Performance'],
  },
  {
    name: 'Jurídico & Compliance',
    head: 'Rawls',
    headReportsTo: 'Martinez',
    color: '#FFD700',
    subsectors: ['Legal', 'Compliance', 'LGPD', 'Contratos', 'Regulatório', 'Governança'],
  },
  {
    name: 'Estratégia',
    head: 'Porter',
    headReportsTo: 'Galvin',
    color: '#5F9EA0',
    subsectors: ['Estratégia Corporativa', 'Planejamento', 'Melhoria Contínua', 'Lean', 'Projetos'],
  },
  {
    name: 'Operações',
    head: 'Ohno',
    headReportsTo: 'Jeff',
    color: '#D2691E',
    subsectors: ['Entregas', 'SLAs', 'Logística', 'Produção', 'Operações'],
  },
  {
    name: 'Comercial',
    head: 'Ziglar',
    headReportsTo: 'Belfort',
    color: '#00008B',
    subsectors: ['Funil', 'Propostas', 'Follow-up', 'Vendas', 'CRM'],
  },
  {
    name: 'RH / Pessoas',
    head: 'Maslow',
    headReportsTo: 'Grabiner',
    color: '#5F9EA0',
    subsectors: ['Rotinas internas', 'Treinamento', 'Recrutamento', 'Cultura'],
  },
];

const EMPRESAS = [
  { name: 'DevStore', role: 'Software de Gestão', color: '#5F9EA0', agents: DEVSTORE_AGENTS },
  { name: 'TIExpress', role: 'Suporte Técnico Remoto', color: '#5F9EA0', agents: TIEXPRESS_AGENTS },
  { name: 'Nexus Engenharia', role: 'Seg./ESG/TI/Projetos', color: '#5F9EA0', agents: NEXUS_AGENTS },
  { name: 'Neuraxis', role: 'Produtos de IA', color: '#5F9EA0', agents: NEURAXIS_AGENTS },
  { name: 'Ilusion', role: 'Comunicação/Streaming', color: '#5F9EA0', agents: ILUSION_AGENTS },
];

const AGENTES_OPERACIONAIS: Agent[] = [
  { name: 'AURA', role: 'Head CS — Customer Success', status: 'ready', company: 'CS' },
  { name: 'Luana', role: 'Agente CS — Chatwoot', status: 'ready', company: 'CS' },
  { name: 'Rafael', role: 'Agente CS — CRM', status: 'ready', company: 'CS' },
  ...TIEXPRESS_AGENTS,
  ...DEVSTORE_AGENTS,
  ...NEXUS_AGENTS,
  ...NEURAXIS_AGENTS,
  ...ILUSION_AGENTS,
];

export default function OrganogramaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white text-shadow mb-2">Organograma da X Digital</h1>
        <p className="text-[#94A3B8]/80">Hierarquia do ecossistema X Digital — Hub de Tecnologia</p>
      </div>

      {/* NÍVEL 0 - PRESIDÊNCIA */}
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

      {/* NÍVEL 1 - CEO DE IA */}
      <div className="flex justify-center mb-12">
        <div className="bg-[#5F9EA0]/20 p-4 rounded-xl text-white border border-[#5F9EA0]/30 shadow-[0_0_15px_rgba(95,158,160,0.3)] max-w-xs">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#5F9EA0]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9EA0]">NÍVEL 1 — EXECUTIVO</span>
          </div>
          <h3 className="text-xl font-bold text-white">Jobs</h3>
          <p className="text-sm text-white/80 font-medium">CEO de IA — X Digital</p>
          <p className="text-xs text-[#94A3B8]/60 mt-2">Coordena os 9 C-Levels, decide o que vai ao Conclave</p>
        </div>
      </div>

      {/* NÍVEL 2 - C-LEVELS DO ECOSISTEMA */}
      <div className="flex justify-center mb-12">
        <div className="bg-[#00008B]/20 p-6 rounded-xl text-white border border-[#00008B]/30 shadow-[0_0_15px_rgba(0,0,139,0.4)] max-w-xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-[#00008B]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#FFD700]">NÍVEL 2 — C-LEVELS DO HUB</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CLEVELS.map((clevel) => (
              <div key={clevel.name} className="bg-[#0A0A0F] p-3 rounded-lg border border-[#00008B]/40 flex flex-col items-center gap-2 text-center">
                <span className="text-xs font-bold text-[#FFD700] uppercase tracking-wider">{clevel.status === 'ready' ? 'Ativo' : 'Verificando'}</span>
                <h4 className="text-sm font-bold text-white">{clevel.name}</h4>
                <p className="text-xs text-[#94A3B8]/80">{clevel.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NÍVEL 3 - SETORES COM HEAD */}
      <div className="mb-12">
        <div className="flex justify-center mb-6">
          <div className="bg-[#1A1A2E] p-4 rounded-xl border border-[#1A1A2E]/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-[#FFD700]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFD700]">NÍVEL 3 — SETORES DO HUB</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SETORES.map((setor) => (
            <div key={setor.name} className="bg-[#1A1A2E] p-4 rounded-xl border border-[#1A1A2E]/50 hover:border-[#FFD700]/30 transition-all">
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-3 h-3 rounded-full`} style={{ backgroundColor: setor.color }} />
                <h4 className="text-sm font-bold text-white">{setor.name}</h4>
              </div>
              <p className="text-xs text-[#FFD700]/80 mb-1">Head: {setor.head}</p>
              <p className="text-[10px] text-[#94A3B8]/50 mb-2">Responde a: {setor.headReportsTo}</p>
              <div className="space-y-1">
                {setor.subsectors.map((sub) => (
                  <div key={sub} className="bg-[#0A0A0F] px-3 py-1.5 rounded text-xs text-[#94A3B8]/80 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#5F9EA0]/40" />
                    {sub}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* NÍVEL 4 - EMPRESAS DO ECOSISTEMA */}
      <div className="flex justify-center mb-12">
        <div className="bg-[#1A1A2E] p-4 rounded-xl border border-[#1A1A2E]/50 max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-2 h-2 rounded-full bg-[#5F9EA0]" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9EA0]">NÍVEL 4 — EMPRESAS DO HUB</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
            {EMPRESAS.map((empresa) => (
              <div key={empresa.name} className="bg-[#0A0A0F] p-3 rounded-lg border border-[#1A1A2E]/30 flex flex-col gap-1">
                <h5 className="text-sm font-bold text-white">{empresa.name}</h5>
                <p className="text-xs text-[#94A3B8]/70">{empresa.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NÍVEL 5 - AGENTES OPERACIONAIS */}
      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-[#5F9EA0]" />
          <h3 className="text-lg font-bold text-white">NÍVEL 5 — Agentes Operacionais por Empresa</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {AGENTES_OPERACIONAIS.map((agent) => (
            <div key={agent.name} className="bg-[#0A0A0F] p-3 rounded-lg border border-[#1A1A2E]/30 text-center flex flex-col items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${agent.status === 'verifying' ? 'bg-[#D2691E]/50' : 'bg-[#10B981]/50'}`} />
              <span className={`text-xs font-bold ${agent.status === 'verifying' ? 'text-[#D2691E]' : 'text-[#10B981]'}`}>
                {agent.status === 'verifying' ? 'Verificando' : 'Ativo'}
              </span>
              <h4 className="text-sm font-bold text-white">{agent.name}</h4>
              <p className="text-xs text-[#94A3B8]">{agent.role}</p>
              {agent.company && <p className="text-[10px] text-[#5F9EA0]/70 uppercase">{agent.company}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* LEGENDA */}
      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <h2 className="text-lg font-bold text-white mb-6">Legenda de Níveis</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          <div className="flex items-center gap-2 p-2 bg-[#0A0A0F]/50 rounded">
            <div className="w-3 h-3 rounded-full bg-[#FFD700]" />
            <span className="text-sm text-[#FFD700] font-bold">Nível 0</span>
            <span className="text-sm text-[#94A3B8]">Presidente — Kleber Siqueira</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-[#0A0A0F]/50 rounded">
            <div className="w-3 h-3 rounded-full bg-[#5F9EA0]" />
            <span className="text-sm text-[#5F9EA0] font-bold">Nível 1</span>
            <span className="text-sm text-[#94A3B8]">CEO de IA — Jobs</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-[#0A0A0F]/50 rounded">
            <div className="w-3 h-3 rounded-full bg-[#00008B]" />
            <span className="text-sm text-[#FFD700] font-bold">Nível 2</span>
            <span className="text-sm text-[#94A3B8]">9 C-Levels do Hub (Jobs coordena os 9)</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-[#0A0A0F]/50 rounded">
            <div className="w-3 h-3 rounded-full bg-[#FFD700]" />
            <span className="text-sm text-[#FFD700] font-bold">Nível 3</span>
            <span className="text-sm text-[#94A3B8]">11 Setores com Head (Cada Head responde ao seu C-Level)</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-[#0A0A0F]/50 rounded">
            <div className="w-3 h-3 rounded-full bg-[#5F9EA0]" />
            <span className="text-sm text-[#5F9EA0] font-bold">Nível 4</span>
            <span className="text-sm text-[#94A3B8]">Empresas (DevStore, TIExpress, Nexus, Neuraxis, Ilusion)</span>
          </div>
          <div className="flex items-center gap-2 p-2 bg-[#0A0A0F]/50 rounded">
            <div className="w-3 h-3 rounded-full bg-[#10B981]" />
            <span className="text-sm text-[#10B981] font-bold">Nível 5</span>
            <span className="text-sm text-[#94A3B8]">Agentes Operacionais por empresa</span>
          </div>
        </div>
        <div className="mt-4 p-4 bg-[#1A1A2E]/50 border border-[#1A1A2E]/30 rounded-lg">
          <h3 className="text-sm font-bold text-[#5F9EA0] mb-2">9 C-Levels do Hub (Nível 2)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Jobs</span> — CEO de IA
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Warren</span> — CFO — Financeiro
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Galvin</span> — Processos / PMO
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Martinez</span> — CLO — Jurídico / Compliance
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Jeff</span> — COO — Operações
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Belfort</span> — CCO — Comercial
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Blackmore</span> — Diretor CS — Customer Success
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Grabiner</span> — CHRO — RH / Pessoas
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Wojcicki</span> — CMO — Marketing
            </div>
            <div className="bg-[#0A0A0F] p-2 rounded border border-[#1A1A2E]/30">
              <span className="text-[#FFD700]">Musk</span> — CTO — Engenharia
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
