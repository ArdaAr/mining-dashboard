import { useDashboardStore } from '../store/useDashboardStore';

export default function DataTable() {
  const { selectedCommodity, coalProduction, gasProduction, isLoading } = useDashboardStore();

  const data = selectedCommodity === 'Coal' ? coalProduction : gasProduction;

  if (isLoading) return <div className="skeleton h-64 w-full bg-base-200/50"></div>;

  return (
    <div className="card bg-base-100/50 backdrop-blur-sm shadow-xl border border-base-content/10 overflow-hidden">
      {/* Header with Adaptive Styling */}
      <div className="p-4 border-b border-base-content/10 bg-base-200/30 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <h3 className="font-black uppercase text-[10px] tracking-[0.2em] text-base-content/70">
              Raw Ledger: {selectedCommodity}
            </h3>
            <span className="text-[9px] font-mono text-primary uppercase opacity-60 italic">Query_Result: {data.length} records found</span>
          </div>
        </div>
        <div className="flex items-center gap-2 px-2 py-1 rounded bg-base-300/50 border border-base-content/5">
          <div className="h-1.5 w-1.5 rounded-full bg-success animate-pulse"></div>
          <span className="text-[8px] font-mono text-base-content/40 uppercase">Buffer_Synced</span>
        </div>
      </div>

      <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-base-content/10">
        <table className="table table-sm w-full border-separate border-spacing-0">
          <thead>
            <tr className="bg-base-200/20">
              <th className="text-[10px] uppercase tracking-wider font-mono opacity-50 border-b border-base-content/10">Period</th>
              <th className="text-[10px] uppercase tracking-wider font-mono opacity-50 border-b border-base-content/10">Node_Loc</th>
              <th className="text-[10px] uppercase tracking-wider font-mono opacity-50 border-b border-base-content/10">Log_Description</th>
              <th className="text-right text-[10px] uppercase tracking-wider font-mono opacity-50 border-b border-base-content/10">
                Metric ({selectedCommodity === 'Coal' ? 'Short Tons' : 'MCF'})
              </th>
            </tr>
          </thead>
          <tbody className="text-[11px]">
            {data.slice(0, 15).map((row, i) => (
              <tr 
                key={i} 
                className="hover:bg-primary/5 transition-colors group border-b border-base-content/5"
              >
                {/* Period - Monospace & Dimmed */}
                <td className="font-mono text-base-content/60 py-3">{row.period}</td>
                
                {/* Location - High Contrast Badge Style */}
                <td>
                  <span className="px-2 py-0.5 rounded bg-base-300 text-base-content font-black tracking-tight border border-base-content/5">
                    {selectedCommodity === 'Coal' ? row.stateRegionId : row.duoarea}
                  </span>
                </td>
                
                {/* Description - Truncated with secondary color */}
                <td className="max-w-xs truncate text-base-content/70 font-medium">
                  {selectedCommodity === 'Coal' ? row.stateRegionDescription : row['series-description']}
                </td>
                
                {/* Value - Primary Highlight with glow-like text */}
                <td className="text-right font-mono font-black text-primary group-hover:text-primary-focus transition-colors">
                  {new Intl.NumberFormat().format(parseFloat(row.production || row.value || 0))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer Status Bar */}
      <div className="p-2 bg-base-200/30 border-t border-base-content/10 flex justify-center">
        <span className="text-[8px] font-mono opacity-30 uppercase tracking-[0.3em]">End_of_Live_Teleprinter_Output</span>
      </div>
    </div>
  );
}