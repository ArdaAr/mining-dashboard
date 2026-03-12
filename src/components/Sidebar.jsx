import { useDashboardStore } from '../store/useDashboardStore';
import { Pickaxe, Flame, ShieldCheck, Cpu } from 'lucide-react';
import FilterPanel from './FilterPanel';

export default function Sidebar() {
  const { selectedCommodity, setCommodity } = useDashboardStore();

  return (
    <aside className="w-64 h-full bg-base-100 border-r border-base-content/10 flex flex-col">
      {/* Top Section: Commodity Selector */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <Cpu size={14} className="text-primary animate-pulse" />
          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
            Source_Selection
          </label>
        </div>

        {/* Industrial Toggle Tabs */}
        <div className="grid grid-cols-2 p-1 bg-slate-900/80 border border-white/5 rounded-xl gap-1">
          <button
            onClick={() => setCommodity('Coal')}
            className={`flex flex-col items-center justify-center py-3 rounded-lg transition-all duration-300 gap-1
              ${selectedCommodity === 'Coal' 
                ? 'bg-primary text-primary-content shadow-[0_0_15px_rgba(250,204,21,0.3)] scale-100' 
                : 'text-white/40 hover:bg-white/5 hover:text-white scale-95'}`}
          >
            <Pickaxe size={18} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Coal</span>
          </button>

          <button
            onClick={() => setCommodity('Natural Gas')}
            className={`flex flex-col items-center justify-center py-3 rounded-lg transition-all duration-300 gap-1
              ${selectedCommodity === 'Natural Gas' 
                ? 'bg-primary text-primary-content shadow-[0_0_15px_rgba(250,204,21,0.3)] scale-100' 
                : 'text-white/40 hover:bg-white/5 hover:text-white scale-95'}`}
          >
            <Flame size={18} />
            <span className="text-[10px] font-bold uppercase tracking-tighter">Gas</span>
          </button>
        </div>
      </div>

      {/* Technical Divider */}
      <div className="relative h-px w-full bg-gradient-to-r from-transparent via-primary/20 to-transparent">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-2 bg-base-100 text-[9px] font-mono text-primary/40">
          PARAMETERS_V1
        </div>
      </div>

      {/* Middle Section: Filter Panel */}
      <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
        <FilterPanel />
        
        {/* Enhanced Conditional Indicator */}
        {selectedCommodity === 'Coal' && (
          <div className="mt-8 relative group">
            <div className="absolute -inset-0.5 bg-success/20 rounded-lg blur opacity-20 group-hover:opacity-40 transition"></div>
            <div className="relative p-4 bg-slate-900 border border-success/20 rounded-lg flex items-start gap-3">
              <ShieldCheck size={16} className="text-success shrink-0" />
              <div className="space-y-1">
                <p className="text-[10px] font-black text-success uppercase tracking-widest leading-none">
                  Extraction Mode
                </p>
                <p className="text-[9px] font-mono text-white/40 italic">
                  Advanced mine-type analytics active.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Status Bar */}
      <div className="p-4 bg-black/20 border-t border-white/5">
        <div className="flex items-center justify-between text-[9px] font-mono opacity-30 italic">
          <span>ENC_PROTOCOL_7</span>
          <span>STABLE</span>
        </div>
      </div>
    </aside>
  );
}