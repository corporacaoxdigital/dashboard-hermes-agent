import { Phone, Mail, Globe } from 'lucide-react';

const channels = [
  { name: 'WhatsApp', icon: Phone, color: 'text-[#25D366]', status: 'Online', iconColor: 'bg-[#25D366]/20' },
  { name: 'Instagram', icon: Globe, color: 'text-[#E4405F]', status: 'Online', iconColor: 'bg-[#E4405F]/20' },
  { name: 'Facebook', icon: Globe, color: 'text-[#1877F2]', status: 'Online', iconColor: 'bg-[#1877F2]/20' },
  { name: 'Telegram', icon: Globe, color: 'text-[#0088CC]', status: 'Online', iconColor: 'bg-[#0088CC]/20' },
  { name: 'E-mail', icon: Mail, color: 'text-[#D4A017]', status: 'Online', iconColor: 'bg-[#D4A017]/20' },
];

const contactsBySubject = [
  { subject: 'Suporte Técnico', count: 14, color: 'text-[#D4A017]' },
  { subject: 'Vendas', count: 8, color: 'text-[#3D1C7A]' },
  { subject: 'Financeiro', count: 5, color: 'text-[#8A2BE2]' },
  { subject: 'Comercial', count: 6, color: 'text-[#C0C0C0]' },
  { subject: 'Jurídico', count: 2, color: 'text-[#B8860B]' },
  { subject: 'Geral', count: 3, color: 'text-[#94A3B8]' },
];

const urgentPending = [
  { id: 1, client: 'Cliente A', subject: 'Erro no PDV', urgency: 'Crítica', time: '15 min', status: 'Aberto' },
  { id: 2, client: 'Cliente B', subject: 'NF-e não emitiu', urgency: 'Alta', time: '2h 30min', status: 'Aberto' },
  { id: 3, client: 'Cliente C', subject: 'Caixa não abre', urgency: 'Média', time: '4h', status: 'Em andamento' },
];

export default function AtendimentoPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-white text-shadow mb-2">Atendimento ao Cliente</h1>
        <p className="text-[#94A3B8]/80">Contatos, pendências por urgência e status dos canais de comunicação</p>
      </div>

      {/* Canais */}
      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <h2 className="text-lg font-bold text-white mb-6">Status dos Canais de Atendimento</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {channels.map((channel) => (
            <div key={channel.name} className="bg-[#0A0A0F] p-4 rounded-lg border border-[#1A1A2E]/30 text-center">
              <div className={`w-10 h-10 rounded-lg ${channel.iconColor} flex items-center justify-center mb-3`}>
                <channel.icon className="w-5 h-5" />
              </div>
              <h4 className="text-sm font-bold text-white">{channel.name}</h4>
              <span className="text-xs font-bold text-[#10B981]">{channel.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Contatos por assunto */}
        <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
          <h2 className="text-lg font-bold text-white mb-6">Contatos por Assunto</h2>
          <div className="space-y-3">
            {contactsBySubject.map((item) => (
              <div key={item.subject} className="flex items-center justify-between py-2 border-b border-[#1A1A2E]/30 last:border-0">
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${item.color.includes('#D4A017') ? 'bg-[#D4A017]' : item.color.includes('#3D1C7A') ? 'bg-[#3D1C7A]' : item.color.includes('#8A2BE2') ? 'bg-[#8A2BE2]' : 'bg-[#C0C0C0]'}`} />
                  <span className="text-sm text-white">{item.subject}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-24 bg-[#1A1A2E] rounded-full h-2 border border-[#D4A017]/30 overflow-hidden">
                    <div className={`h-full bg-gradient-to-r from-[#D4A017] to-[#3D1C7A] w-[${Math.min((item.count / 14) * 100, 100)}%]`} />
                  </div>
                  <span className={`text-xs font-bold ${item.color}`}>{item.count}</span>
                </div>
              </div>
            ))}
            <div className="pt-4 border-t border-[#1A1A2E]/30 flex items-center justify-between">
              <span className="text-sm font-bold text-white">Total</span>
              <span className="text-xs font-mono text-white">38 contatos</span>
            </div>
          </div>
        </div>

        {/* Pendentes por urgência */}
        <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
          <h2 className="text-lg font-bold text-white mb-6">Pendentes por Urgência</h2>
          <div className="space-y-4">
            {urgentPending.map((item) => (
              <div key={item.id} className="bg-[#0A0A0F] p-4 rounded-lg border border-[#1A1A2E]/30">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-bold text-white">#{item.id} — {item.client}</span>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded ${item.urgency === 'Crítica' ? 'bg-[#EF4444]/20 text-[#EF4444]' : item.urgency === 'Alta' ? 'bg-[#3D1C7A]/20 text-[#3D1C7A]' : 'bg-[#8A2BE2]/20 text-[#B45309]'}`}>
                    {item.urgency}
                  </span>
                </div>
                <p className="text-sm text-[#94A3B8] mb-2">{item.subject}</p>
                <div className="flex items-center gap-4 text-xs">
                  <span className="text-[#94A3B8]">{item.time}</span>
                  <span className="text-[#94A3B8]">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-[#1A1A2E] p-6 rounded-xl border border-[#1A1A2E]/50">
        <h2 className="text-lg font-bold text-white mb-6">Resumo de Atendimento</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Contatos', value: '38', color: 'text-[#D4A017]' },
            { label: 'Pendentes', value: '3', color: 'text-[#3D1C7A]' },
            { label: 'Em Andamento', value: '1', color: 'text-[#8A2BE2]' },
            { label: 'Resolvidos Hoje', value: '24', color: 'text-[#10B981]' },
          ].map((item) => (
            <div key={item.label} className="bg-[#0A0A0F] p-4 rounded-lg border border-[#1A1A2E]/30 text-center">
              <p className="text-xs text-[#94A3B8]/60 uppercase mb-1">{item.label}</p>
              <span className={`text-2xl font-bold ${item.color}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
