import { useMemo } from 'react';
import { useDashboardStore } from '../store/useDashboardStore';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, ReferenceLine, Dot 
} from 'recharts';

export default function CommodityChart() {
  const { selectedCommodity, coalProduction } = useDashboardStore();

  const chartData = useMemo(() => {
    if (!coalProduction || coalProduction.length === 0) return [];

    const yearlyTotals = coalProduction.reduce((acc, row) => {
      const year = row.period;
      const production = parseFloat(row.production) || 0; 
      
      if (!acc[year]) {
        acc[year] = { year, totalProduction: 0 };
      }
      acc[year].totalProduction += production;
      return acc;
    }, {});

    return Object.values(yearlyTotals).sort((a, b) => a.year - b.year);
  }, [coalProduction]);

  // Calculate Average for the Reference Line
  const averageProd = useMemo(() => {
    if (chartData.length === 0) return 0;
    return chartData.reduce((sum, d) => sum + d.totalProduction, 0) / chartData.length;
  }, [chartData]);

  // Advanced Tooltip Component
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 backdrop-blur-md border border-primary/30 p-3 rounded-lg shadow-2xl">
          <p className="text-[10px] font-mono text-primary/60 uppercase tracking-widest mb-1 italic">
            Snapshot_{label}
          </p>
          <p className="text-xl font-mono font-black text-white">
            {new Intl.NumberFormat('en-US').format(payload[0].value)}
            <span className="text-[10px] ml-1 opacity-50 font-normal">Tons</span>
          </p>
          <div className="w-full h-[1px] bg-white/10 my-1"></div>
          <p className="text-[9px] text-success uppercase font-bold">Status: Verified</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-96 flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/70">
            {selectedCommodity} Production Trends
          </h3>
          <p className="text-[10px] font-mono text-primary/40 uppercase tracking-tighter">
            Unit: Short Tons (Consolidated National)
          </p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono text-primary animate-pulse">● LIVE_FEED</span>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 10 }}>
            <defs>
              <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FACC15" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#FACC15" stopOpacity={0}/>
              </linearGradient>
            </defs>
            
            <CartesianGrid 
              strokeDasharray="3 3" 
              stroke="#ffffff10" 
              vertical={false} 
            />
            
            <XAxis 
              dataKey="year" 
              stroke="#475569" 
              fontSize={10} 
              tickMargin={10}
              axisLine={false}
              tickLine={false}
            />
            
            <YAxis 
              stroke="#475569" 
              fontSize={10} 
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`} 
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#FACC15', strokeWidth: 1, strokeDasharray: '5 5' }} />
            
            {/* Horizontal average line */}
            <ReferenceLine 
              y={averageProd} 
              stroke="#FACC15" 
              strokeDasharray="3 3" 
              opacity={0.2}
              label={{ value: 'AVG', position: 'right', fill: '#FACC15', fontSize: 10, opacity: 0.5 }} 
            />

            <Area 
              type="monotone" 
              dataKey="totalProduction" 
              stroke="#FACC15" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorProd)" 
              animationDuration={2000}
              activeDot={{ r: 6, fill: '#FACC15', stroke: '#0f172a', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}