import { useDashboardStore } from '../store/useDashboardStore';
import { TrendingUp, Database, Factory } from 'lucide-react';

export default function SummaryCards() {
  const { 
    selectedCommodity, 
    coalProduction, coalConsumption, coalReserves,
    gasProduction, gasConsumption, gasReserves 
  } = useDashboardStore();

  const getTotals = () => {
    if (selectedCommodity === 'Coal') {
      return {
        prod: coalProduction.reduce((sum, d) => sum + (parseFloat(d.production) || 0), 0),
        cons: coalConsumption.reduce((sum, d) => sum + (parseFloat(d.consumption) || 0), 0),
        res: coalReserves.reduce((sum, d) => sum + (parseFloat(d['recoverable-reserves']) || 0), 0),
        unit: 'Tons'
      };
    } else {
      return {
        prod: gasProduction.reduce((sum, d) => sum + (parseFloat(d.value) || 0), 0),
        cons: gasConsumption.reduce((sum, d) => sum + (parseFloat(d.value) || 0), 0),
        res: gasReserves.reduce((sum, d) => sum + (parseFloat(d.value) || 0), 0),
        unit: 'BCF'
      };
    }
  };

  const totals = getTotals();

  const cards = [
    { title: 'Total Production', value: totals.prod, icon: <TrendingUp size={24} />, color: 'primary' },
    { title: 'Total Consumption', value: totals.cons, icon: <Factory size={24} />, color: 'secondary' },
    { title: 'Available Reserves', value: totals.res, icon: <Database size={24} />, color: 'accent' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {cards.map((card, i) => (
        <div 
          key={i} 
          className="group relative overflow-hidden card bg-base-100 shadow-sm border border-base-300 p-6 flex flex-row items-center gap-4 
                     transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-primary/40 cursor-default"
        >
          {/* Animated Scanline Effect */}
          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 overflow-hidden">
             <div className="w-full h-1/2 bg-gradient-to-b from-transparent via-primary/5 to-transparent animate-[scanline_2s_linear_infinite]" />
          </div>

          {/* Icon Container with Industrial Brackets */}
          <div className={`relative p-4 rounded-xl bg-base-200 text-${card.color} transition-transform duration-500 group-hover:scale-110`}>
             {/* Small corner detail */}
             <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-primary/30 group-hover:border-primary"></div>
             {card.icon}
          </div>

          <div className="relative z-10">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-1 transition-opacity group-hover:opacity-100">
              {card.title}
            </p>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-mono font-black tracking-tighter">
                {new Intl.NumberFormat('en-US', { 
                  notation: 'compact', 
                  compactDisplay: 'short' 
                }).format(card.value)}
              </span>
              <span className="text-xs font-bold opacity-40 uppercase group-hover:text-primary transition-colors">
                {totals.unit}
              </span>
            </div>
          </div>

          {/* Bottom highlight bar */}
          <div className="absolute bottom-0 left-0 h-1 bg-primary/20 w-0 group-hover:w-full transition-all duration-500"></div>
        </div>
      ))}
    </div>
  );
}