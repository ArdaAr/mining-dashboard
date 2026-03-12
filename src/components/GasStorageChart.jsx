import { RadialBarChart, RadialBar, Legend, ResponsiveContainer, Tooltip } from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';
import { useMemo } from 'react';

export default function GasStorageChart() {
  const { gasStorage, filters } = useDashboardStore();

  const data = useMemo(() => {
    const targetYear = filters.endYear.toString();
    
    // Industrial color palette: Bright Cyan down to Deep Slate
    const colors = ['#22d3ee', '#0ea5e9', '#3b82f6', '#6366f1', '#4f46e5', '#334155'];

    return gasStorage
      .filter(d => d.period === targetYear) 
      .sort((a, b) => b.value - a.value)
      .slice(0, 6)
      .map((d, index) => ({
        name: d["area-name"]?.replace('Natural Gas ', '') || d.duoarea,
        value: parseFloat(d.value) || 0,
        fill: colors[index % colors.length]
      }));
  }, [gasStorage, filters.endYear]);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-base-300/95 backdrop-blur-md border border-base-content/10 p-3 rounded-lg shadow-2xl font-mono">
          <p className="text-[10px] text-cyan-400 uppercase font-black mb-1">STORAGE_NODE_{data.name}</p>
          <div className="flex justify-between gap-4 items-center">
            <span className="text-[9px] opacity-60">CAPACITY:</span>
            <span className="text-sm font-bold text-white">
              {new Intl.NumberFormat().format(data.value)} <span className="text-[10px] opacity-50">MCF</span>
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="h-80 w-full flex flex-col p-2">
      <div className="flex justify-between items-center mb-4 px-2">
        <div>
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-base-content opacity-70">
            Top Storage Field Capacity
          </h3>
          <p className="text-[9px] font-mono text-cyan-500 uppercase italic">Year_Reference: {filters.endYear}</p>
        </div>
      </div>

      <div className="flex-1 min-h-0 relative">
        <ResponsiveContainer width="100%" height="100%">
          <RadialBarChart 
            cx="40%" cy="50%" 
            innerRadius="20%" outerRadius="100%" 
            barSize={12} 
            data={data}
            startAngle={180} 
            endAngle={-180}
          >
            <RadialBar
              minAngle={15}
              background={{ fill: 'currentColor', className: 'opacity-5' }}
              clockWise
              dataKey="value"
              cornerRadius={10}
              className="hover:opacity-80 transition-opacity"
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend 
              iconSize={8} 
              layout="vertical" 
              verticalAlign="middle" 
              align="right" 
              wrapperStyle={{
                fontSize: '10px',
                fontFamily: 'monospace',
                textTransform: 'uppercase',
                lineHeight: '24px',
                paddingLeft: '10px'
              }}
            />
          </RadialBarChart>
        </ResponsiveContainer>
        
        {/* Decorative Center Detail */}
        <div className="absolute top-1/2 left-[40%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center pointer-events-none">
          <div className="w-10 h-10 rounded-full border border-cyan-500/20 flex items-center justify-center">
             <div className="w-1 h-1 bg-cyan-500 rounded-full animate-ping"></div>
          </div>
        </div>
      </div>
    </div>
  );
}