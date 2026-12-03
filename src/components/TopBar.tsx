import { Bell, Menu, Search } from 'lucide-react';

export function TopBar() {
  return (
    <header className="h-16 bg-[#0A0A0F] border-b border-[#1A1A2E] flex items-center justify-between px-6 shrink-0">
      <div className="flex items-center gap-4">
        <button className="#0A0A0F p-2 rounded-lg hover:bg-[#1A1A2E]/50 text-[#94A3B8]">
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex-1 max-w-2xl relative">
          <div className="absolute left-3 top-2.5 text-[#94A3B8]">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Buscar no dashboard..."
            className="w-full pl-10 pr-4 py-2 border border-[#1A1A2E]/50 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#5F9EA0]/50 focus:border-transparent bg-transparent text-white placeholder-[#94A3B8]/40"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="#0A0A0F p-2 rounded-lg hover:bg-[#1A1A2E]/50 text-[#94A3B8] relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#D2691E] border-2 border-[#0A0A0F]" />
        </button>
        <div className="w-8 h-8 rounded-full bg-[#5F9EA0] flex items-center justify-center text-[#0A0A0F] text-xs font-bold shadow-[0_0_10px_rgba(95,158,160,0.5)]">
          K
        </div>
      </div>
    </header>
  );
}
