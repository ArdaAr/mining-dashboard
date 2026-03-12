import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, ReferenceArea } from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';
import { useMemo } from 'react';

export default function InventoryChart() {
  const { coalConsumption } = useDashboardStore();

  const data = useMemo(() => {
    const yearly = coalConsumption.reduce((acc, curr) => {
      const year = curr.period;
      if (!acc[year]) acc[year] = { year, stocks: 0, consumption: 0 };
      acc[year].stocks += parseFloat(curr.stocks) || 0;
      acc[year].consumption += parseFloat(curr.consumption) || 0;
      return acc;
    }, {});

    return Object.values(yearly).sort((a, b) => a.year - b.year);
  }, [coalConsumption]);

  // Find the minimum stock value to set a "Safety Threshold"
  const safetyThreshold = 150000000; // Example: 150M Tons is the danger zone

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-slate-900/90 backdrop-blur-md border border-white/10 p-3 rounded-lg shadow-2xl font-mono">
          <p className="text-[10px] text-amber-500 uppercase font-black mb-2 border-b border-white/5 pb-1">
            LOG_YEAR: {label}
          </p>
          <div className="space-y-1 text-xs">
            <p className="flex justify-between gap-6">
              <span className="opacity-50">Current_Stocks:</span>
              <span className="text-amber-400 font-bold">{(payload[0].value / 1e6).toFixed(1)}M t</span>
            </p>
            <p className="flex justify-between gap-6">
              <span className="opacity-50">Burn_Rate:</span>
              <span className="text-red-500 font-bold">{(payload[1].value / 1e6).toFixed(1)}M t</span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-80 w-full flex flex-col group">
      <div className="flex justify-between items-center mb-4 px-1">
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-base-content opacity-70">
            Strategic Reserves vs. Burn Rate
          </h3>
          <p className="text-[9px] font-mono text-amber-600/60 uppercase italic">
            Monitoring Resource Depletion Curves
          </p>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[8px] font-mono opacity-40">AUTO_SCALE: ON</span>
           <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></div>
        </div>
      </div>
      
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart 
            data={data} 
            margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
          >
            <defs>
              <linearGradient id="stockGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#fbbf24" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="#fbbf24" stopOpacity={0.1}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="currentColor" className="text-base-content/10" />
            
            <XAxis 
              dataKey="year" 
              stroke="currentColor"
              className="text-base-content/40 font-mono text-[9px]"
              axisLine={false}
              tickLine={false}
              tickMargin={12}
            />
            
            <YAxis 
              stroke="currentColor"
              className="text-base-content/40 font-mono text-[9px]"
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1e6).toFixed(0)}M`} 
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'currentColor', opacity: 0.05 }} />

            {/* Safety Reference Area: Highlights the danger zone at the bottom of the chart */}
            <ReferenceArea y1={0} y2={safetyThreshold} fill="var(--er)" fillOpacity={0.03} />
            
            <Legend 
              verticalAlign="top" 
              align="right" 
              iconType="circle"
              wrapperStyle={{ 
                paddingBottom: '25px', 
                fontSize: '9px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                opacity: 0.6
              }} 
            />

            <Bar 
              dataKey="stocks" 
              fill="url(#stockGradient)" 
              name="Active Reserves" 
              radius={[2, 2, 0, 0]} 
              barSize={28}
            />

            <Line 
              type="monotone" 
              dataKey="consumption" 
              stroke="#ef4444" 
              strokeWidth={2} 
              name="Depletion Rate" 
              dot={{ r: 2, fill: '#ef4444', strokeWidth: 0 }}
              activeDot={{ r: 5, stroke: '#ef4444', strokeWidth: 2, fill: '#0f172a' }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 text-[8px] font-mono uppercase opacity-30 text-center flex justify-center gap-4">
        <span>Unit_Scale: 1.0M Short Tons</span>
        <span>|</span>
        <span className="text-red-500/80 animate-pulse">Base_Reserves_Critical_Below_150M</span>
      </div>
    </div>
  );
}