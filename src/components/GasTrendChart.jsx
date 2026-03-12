import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';
import { useMemo } from 'react';

export default function GasTrendChart() {
  const { gasProduction, gasConsumption } = useDashboardStore();

  const data = useMemo(() => {
    const years = [...new Set([...gasProduction, ...gasConsumption].map(d => d.period))].sort();
    
    return years.map(year => {
      const prod = gasProduction.filter(d => d.period === year).reduce((s, c) => s + parseFloat(c.value || 0), 0);
      const cons = gasConsumption.filter(d => d.period === year).reduce((s, c) => s + parseFloat(c.value || 0), 0);
      return { year, production: prod, consumption: cons };
    });
  }, [gasProduction, gasConsumption]);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-300/95 backdrop-blur-md border border-base-content/10 p-3 rounded-lg shadow-2xl font-mono">
          <p className="text-[10px] text-cyan-400 uppercase font-black mb-2 border-b border-base-content/10 pb-1">
            GAS_FLOW_LOG: {label}
          </p>
          <div className="space-y-1 text-xs text-base-content">
            <p className="flex justify-between gap-6">
              <span className="opacity-60 italic text-cyan-500">Supply:</span>
              <span className="font-bold">{(payload[0].value / 1e6).toFixed(2)}M <span className="text-[9px]">MCF</span></span>
            </p>
            <p className="flex justify-between gap-6">
              <span className="opacity-60 italic text-slate-400">Demand:</span>
              <span className="font-bold">{(payload[1].value / 1e6).toFixed(2)}M <span className="text-[9px]">MCF</span></span>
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
            Natural Gas: Supply vs Demand
          </h3>
          <p className="text-[9px] font-mono text-cyan-500 uppercase tracking-tighter italic">Cryogenic_Flow_Dynamics</p>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[8px] font-mono text-base-content opacity-30">UNIT: MILLION_CUBIC_FEET</span>
           <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart 
            data={data} 
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <defs>
              {/* Cyan Gradient for Supply */}
              <linearGradient id="colorProdCyan" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
              </linearGradient>
              {/* Slate/Indigo Gradient for Demand */}
              <linearGradient id="colorConsSlate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748b" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#64748b" stopOpacity={0}/>
              </linearGradient>
            </defs>

            <CartesianGrid 
              strokeDasharray="4 4" 
              vertical={false} 
              stroke="currentColor" 
              className="text-base-content opacity-5" 
            />
            
            <XAxis 
              dataKey="year" 
              stroke="currentColor" 
              className="text-base-content/40 font-mono text-[9px]"
              axisLine={false}
              tickLine={false}
              tickMargin={10}
            />
            
            <YAxis 
              stroke="currentColor" 
              className="text-base-content/40 font-mono text-[9px]"
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `${(v / 1e6).toFixed(0)}M`} 
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Legend 
              verticalAlign="top" 
              align="right"
              iconType="circle"
              wrapperStyle={{ 
                paddingBottom: '20px',
                fontSize: '9px',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                opacity: 0.6
              }} 
            />

            <Area 
              type="monotone" 
              dataKey="production" 
              stroke="#06b6d4" 
              strokeWidth={3}
              fillOpacity={1} 
              fill="url(#colorProdCyan)" 
              name="Extraction_Supply" 
              animationDuration={2000}
            />
            
            <Area 
              type="monotone" 
              dataKey="consumption" 
              stroke="#64748b" 
              strokeWidth={2}
              strokeDasharray="5 5"
              fillOpacity={1} 
              fill="url(#colorConsSlate)" 
              name="Industrial_Demand" 
              animationDuration={2500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 text-[8px] font-mono uppercase opacity-30 flex justify-center gap-4 italic border-t border-base-content/5 pt-2">
        <span>System_Check: Synchronized</span>
        <span className="text-cyan-500/50">●</span>
        <span>Data_Source: EIA_Grid_Telemetry</span>
      </div>
    </div>
  );
}