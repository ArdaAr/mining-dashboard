import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';
import { useMemo } from 'react';

export default function TopProducersChart() {
  const { coalProduction, filters } = useDashboardStore();

  const data = useMemo(() => {
    if (!coalProduction.length) return [];
    
    const targetYear = filters.endYear.toString();
    const forbiddenWords = ['Total', 'River', 'Region', 'Mountain', 'USA', 'U.S.'];

    return coalProduction
      .filter(d => d.period === targetYear)
      .map(d => ({
        name: d.stateRegionDescription || d['area-name'],
        value: parseFloat(d.production || d.value) || 0
      }))
      .filter(d => !forbiddenWords.some(word => d.name.includes(word)))
      .filter(d => d.value > 0)
      .sort((a, b) => b.value - a.value)
      .slice(0, 10);
  }, [coalProduction, filters.endYear]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-300/95 backdrop-blur-md border border-base-content/10 p-3 rounded-lg shadow-2xl font-mono">
          <p className="text-[10px] text-primary uppercase font-black mb-1">Sector_Analysis</p>
          <p className="text-sm font-bold text-base-content mb-1">{payload[0].payload.name}</p>
          <div className="w-full h-px bg-base-content/10 my-2" />
          <p className="text-xs flex justify-between gap-4">
            <span className="text-base-content/60 uppercase">Output:</span>
            <span className="text-primary font-bold">
              {new Intl.NumberFormat().format(payload[0].value)} <span className="text-[9px]">Tons</span>
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-80 w-full flex flex-col group">
      <div className="flex justify-between items-center mb-6 px-1">
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-base-content opacity-70">
            Regional Production Power
          </h3>
          <p className="text-[9px] font-mono text-primary uppercase">Top_10_Output_States</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-base-content opacity-40">CYCLE:</span>
          <span className="badge badge-primary badge-sm font-mono font-bold tracking-widest px-3">
            {filters.endYear}
          </span>
        </div>
      </div>
      
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 0, right: 45, left: 10, bottom: 0 }}
          >
            <defs>
              {/* Electric Cyan for Top Rank */}
              <linearGradient id="topRankGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#06b6d4" stopOpacity={1} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0.4} />
              </linearGradient>
              {/* Industrial Amber for others */}
              <linearGradient id="standardGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.9} />
                <stop offset="100%" stopColor="#fbbf24" stopOpacity={0.3} />
              </linearGradient>
            </defs>

            <CartesianGrid 
              strokeDasharray="3 3" 
              horizontal={true} 
              vertical={false} 
              stroke="currentColor" 
              className="text-base-content opacity-10" 
            />
            
            <XAxis type="number" hide /> 
            
            <YAxis 
              dataKey="name" 
              type="category" 
              width={100}
              fontSize={10}
              stroke="currentColor"
              className="text-base-content/70 font-mono"
              axisLine={false}
              tickLine={false}
              tickFormatter={(val) => val.length > 12 ? `${val.substring(0, 12)}.` : val}
            />
            
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={{ fill: 'currentColor', opacity: 0.05 }} 
            />
            
            <Bar 
              dataKey="value" 
              radius={[0, 2, 2, 0]} 
              barSize={18}
            >
              <LabelList 
                dataKey="value" 
                position="right" 
                formatter={(val) => `${(val / 1e6).toFixed(1)}M`} 
                className="fill-base-content opacity-60 font-mono text-[9px]"
                offset={10}
              />
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={index === 0 ? "url(#topRankGrad)" : "url(#standardGrad)"} 
                  className="hover:saturate-150 transition-all duration-300 cursor-pointer"
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-2 border-t border-base-content/5 pt-2 flex justify-between items-center px-1">
        <div className="flex gap-4 items-center">
           <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-sm bg-cyan-500 shadow-[0_0_5px_rgba(6,182,212,0.5)]"></div>
              <span className="text-[8px] font-mono text-base-content opacity-40 uppercase tracking-tighter">Leader</span>
           </div>
           <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-sm bg-amber-500 shadow-[0_0_5px_rgba(245,158,11,0.5)]"></div>
              <span className="text-[8px] font-mono text-base-content opacity-40 uppercase tracking-tighter">Sub-Sector</span>
           </div>
        </div>
        <p className="text-[8px] font-mono text-base-content opacity-30 italic uppercase">Sync: Verified</p>
      </div>
    </div>
  );
}