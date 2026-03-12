import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';

export default function QualityChart() {
  const { coalConsumption } = useDashboardStore();

  const data = coalConsumption
    .map((d) => ({
      heat: parseFloat(d['heat-content']),
      sulfur: parseFloat(d['sulfur-content']),
      state: d.stateDescription,
    }))
    .filter((d) => d.heat > 0 && d.sulfur > 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-300/95 backdrop-blur-md border border-base-content/10 p-3 rounded-lg shadow-2xl font-mono">
          <p className="text-[10px] text-amber-500 uppercase font-black mb-2 border-b border-base-content/10 pb-1">
            Quality_Analysis: {payload[2].value}
          </p>
          <div className="space-y-1 text-xs text-base-content">
            <p className="flex justify-between gap-6">
              <span className="opacity-60 font-mono">Energy_Yield:</span>
              <span className="font-bold text-amber-500">{payload[0].value} <span className="text-[9px]">Btu/lb</span></span>
            </p>
            <p className="flex justify-between gap-6">
              <span className="opacity-60 font-mono">Sulfur_Ratio:</span>
              <span className={`font-bold ${payload[1].value > 2 ? 'text-red-500' : 'text-base-content'}`}>
                {payload[1].value}%
              </span>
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
            Resource Purity Analysis
          </h3>
          <p className="text-[9px] font-mono text-amber-600 uppercase tracking-tighter">Thermal_Energy vs Impurity_Content</p>
        </div>
        {/* Commodity System Light */}
        <div className="flex items-center gap-2">
           <span className="text-[8px] font-mono text-base-content opacity-30 uppercase">Scan_Active</span>
           <div className="h-2 w-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_8px_rgba(245,158,11,0.6)]"></div>
        </div>
      </div>

      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart margin={{ top: 20, right: 20, bottom: 0, left: -20 }}>
            <CartesianGrid 
              strokeDasharray="4 4" 
              stroke="currentColor" 
              className="text-base-content opacity-5" 
              vertical={true} 
            />
            
            <XAxis 
              type="number" 
              dataKey="heat" 
              name="Heat" 
              unit=" Btu/lb" 
              stroke="currentColor"
              className="text-base-content/40 font-mono text-[9px]"
              domain={['auto', 'auto']}
              axisLine={false}
              tickLine={false}
            />
            
            <YAxis 
              type="number" 
              dataKey="sulfur" 
              name="Sulfur" 
              unit="%" 
              stroke="currentColor"
              className="text-base-content/40 font-mono text-[9px]"
              axisLine={false}
              tickLine={false}
            />
            
            <ZAxis type="category" dataKey="state" name="State" />
            
            <Tooltip 
              content={<CustomTooltip />} 
              cursor={{ stroke: 'currentColor', strokeWidth: 1, strokeDasharray: '5 5', className: 'text-base-content/20' }} 
            />
            
            <Scatter 
              name="Coal Quality" 
              data={data} 
              animationDuration={1500}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  // Amber for Standard Quality, Red for High Sulfur (Danger)
                  fill={entry.sulfur > 2 ? '#ef4444' : '#f59e0b'} 
                  className="hover:scale-150 transition-transform cursor-crosshair opacity-80 hover:opacity-100"
                  style={{ 
                    filter: `drop-shadow(0 0 3px ${entry.sulfur > 2 ? 'rgba(239,68,68,0.4)' : 'rgba(245,158,11,0.4)'})` 
                  }}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Commodity Legend */}
      <div className="mt-2 flex justify-end gap-6 text-[8px] font-mono uppercase">
        <div className="flex items-center gap-1.5 group">
          <div className="w-2 h-2 rounded-full bg-amber-500"></div>
          <span className="text-base-content opacity-40 group-hover:opacity-100 transition-opacity">Standard_Coal</span>
        </div>
        <div className="flex items-center gap-1.5 group">
          <div className="w-2 h-2 rounded-full bg-red-500"></div>
          <span className="text-base-content opacity-40 group-hover:opacity-100 transition-opacity">High_Sulfur_Warning</span>
        </div>
      </div>
    </div>
  );
}