import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';
import { useMemo } from 'react';

export default function GasReservesChart() {
  const { gasProduction, gasReserves } = useDashboardStore();

  const data = useMemo(() => {
    const years = [...new Set(gasReserves.map(d => d.period))].sort();
    return years.map(year => {
      const reserve = gasReserves
        .filter(d => d.period === year)
        .reduce((sum, curr) => sum + parseFloat(curr.value || 0), 0);
      const prod = gasProduction
        .filter(d => d.period === year)
        .reduce((sum, curr) => sum + parseFloat(curr.value || 0), 0);

      return { year, reserves: reserve, production: prod };
    });
  }, [gasProduction, gasReserves]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-300/95 backdrop-blur-md border border-base-content/10 p-3 rounded-lg shadow-2xl font-mono">
          <p className="text-[10px] text-indigo-400 uppercase font-black mb-2 border-b border-base-content/10 pb-1">
            RESERVE_AUDIT: {label}
          </p>
          <div className="space-y-1 text-xs">
            <p className="flex justify-between gap-6">
              <span className="opacity-60 text-indigo-300">Total Reserves:</span>
              <span className="font-bold text-indigo-400">{(payload[0].value / 1e6).toFixed(2)}M <span className="text-[9px]">BCF</span></span>
            </p>
            <p className="flex justify-between gap-6">
              <span className="opacity-60 text-cyan-400">Annual Extraction:</span>
              <span className="font-bold text-cyan-400">{(payload[1].value / 1e6).toFixed(2)}M <span className="text-[9px]">BCF</span></span>
            </p>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-80 w-full flex flex-col p-2 group">
      <div className="flex justify-between items-center mb-6 px-2">
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-base-content opacity-70">
            Reserves vs. Annual Extraction
          </h3>
          <p className="text-[9px] font-mono text-indigo-500 uppercase tracking-tighter italic">Storage_Capacity_Utilization</p>
        </div>
        <div className="flex items-center gap-2">
           <div className="h-1.5 w-8 rounded-full bg-indigo-500/20 overflow-hidden">
              <div className="h-full bg-indigo-500 animate-pulse w-2/3"></div>
           </div>
           <span className="text-[8px] font-mono text-base-content opacity-30 uppercase">Telemetry_Stable</span>
        </div>
      </div>
      
      <div className="flex-1 min-h-0 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart 
            data={data} 
            margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
          >
            <defs>
              {/* Deep Indigo Gradient for Reserves */}
              <linearGradient id="reserveGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="#4338ca" stopOpacity={0.2}/>
              </linearGradient>
              {/* Glow for the production line */}
              <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-base-content opacity-5" />
            
            <XAxis 
              dataKey="year" 
              stroke="currentColor" 
              className="text-base-content/40 font-mono text-[9px]"
              tickLine={false}
              axisLine={false}
              tickMargin={12} 
            />

            <YAxis 
              yAxisId="left" 
              stroke="#6366f1" 
              className="font-mono text-[9px] opacity-60"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${(v / 1e6).toFixed(0)}M`}
            />

            <YAxis 
              yAxisId="right" 
              orientation="right" 
              stroke="#22d3ee" 
              className="font-mono text-[9px] opacity-60"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `${(v / 1e6).toFixed(1)}M`}
            />

            <Tooltip content={<CustomTooltip />} />

            <Legend 
              verticalAlign="top" 
              align="right"
              iconType="rect"
              wrapperStyle={{ 
                paddingBottom: '20px', 
                fontSize: '9px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                opacity: 0.5
              }} 
            />

            <Bar 
              yAxisId="left" 
              dataKey="reserves" 
              fill="url(#reserveGrad)" 
              name="Proved_Reserves" 
              radius={[2, 2, 0, 0]} 
              barSize={32}
              className="hover:saturate-150 transition-all duration-300"
            />

            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="production" 
              stroke="#22d3ee" 
              strokeWidth={3} 
              name="Marketed_Extraction" 
              dot={{ r: 3, fill: '#22d3ee', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#22d3ee', stroke: 'oklch(var(--b1))', strokeWidth: 2 }}
              filter="url(#lineGlow)"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}