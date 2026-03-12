import { useDashboardStore } from '../store/useDashboardStore';

export default function TelemetryHeader() {
  const { selectedCommodity, filters } = useDashboardStore();

  const TickerContent = () => (
    <>
      <div className="flex gap-10 items-center px-5">
        <span className="flex gap-2 items-center">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse shadow-[0_0_5px_rgba(34,197,94,0.4)]"></span>
          <span className="opacity-40 uppercase text-[10px] text-base-content">System:</span>
          <span className="text-[10px] font-mono font-bold text-success">ONLINE</span>
        </span>
        
        <span className="flex gap-2 items-center">
          <span className="opacity-40 uppercase text-[10px] text-base-content">Active_Sector:</span>
          <span className="text-[10px] font-mono font-bold text-primary">{selectedCommodity}</span>
        </span>

        <span className="flex gap-2 items-center">
          <span className="opacity-40 uppercase text-[10px] text-base-content">Timeframe:</span>
          {/* Changed text color to base-content for auto-adaptability */}
          <span className="text-[10px] font-mono font-bold text-base-content">{filters.startYear} - {filters.endYear}</span>
        </span>

        <span className="flex gap-2 items-center">
          <span className="opacity-40 uppercase text-[10px] text-base-content">Market_Ref:</span>
          <span className="text-[10px] font-mono font-bold text-warning">EIA-V2-API</span>
        </span>

        <span className="flex gap-2 items-center">
          <span className="opacity-40 uppercase text-[10px] text-base-content">Telemetry:</span>
          <span className="text-[10px] font-mono font-bold text-info">ENCRYPTED</span>
        </span>
        
        {/* Separator adapts to theme line color */}
        <span className="text-base-content opacity-10 mx-4">|</span>
      </div>
    </>
  );

  return (
    /* Changed bg-slate-950 to a theme-relative background with blur */
    <div className="bg-base-300/80 backdrop-blur-sm border-b border-base-content/5 py-1.5 overflow-hidden whitespace-nowrap z-50">
      <div className="flex w-max animate-marquee">
        <TickerContent />
        <TickerContent />
      </div>
    </div>
  );
}