import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';
import { useMemo } from 'react';

export default function EfficiencyChart() {
  const { coalProduction } = useDashboardStore();

  const data = useMemo(() => {
    const yearly = coalProduction.reduce((acc, curr) => {
      const year = curr.period;
      if (!acc[year]) acc[year] = { year, employees: 0, productivitySum: 0, count: 0 };
      acc[year].employees += parseFloat(curr['average-employees']) || 0;
      acc[year].productivitySum += parseFloat(curr.productivity) || 0;
      acc[year].count += 1;
      return acc;
    }, {});
    return Object.values(yearly).map(d => ({
      ...d,
      avgProductivity: (d.productivitySum / d.count).toFixed(2)
    })).sort((a, b) => a.year - b.year);
  }, [coalProduction]);

  // Adaptive HUD Tooltip using theme-aware colors
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-300/95 backdrop-blur-md border border-base-content/10 p-3 rounded-lg shadow-2xl">
          <p className="text-[10px] font-mono text-primary uppercase tracking-widest mb-2 border-b border-base-content/5 pb-1">
            LABOR_METRICS_{label}
          </p>
          <div className="space-y-1">
            <p className="text-sm font-mono flex justify-between gap-4 text-base-content">
              <span className="opacity-50">Personnel:</span>
              <span className="font-bold">{new Intl.NumberFormat().format(payload[0].value)}</span>
            </p>
            <p className="text-sm font-mono flex justify-between gap-4">
              <span className="opacity-50 text-success">Yield/Hr:</span>
              <span className="text-success font-bold">{payload[1].value}t</span>
            </p>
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
            Mining Labor vs. Productivity
          </h3>
          <p className="text-[9px] font-mono text-primary uppercase">Efficiency_Correlation_Index</p>
        </div>
      </div>

      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart 
            data={data}
            margin={{ top: 10, right: 0, left: -20, bottom: 0 }}
          >
            <defs>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
              
              {/* New Indigo/Violet Gradient for Visibility */}
              <linearGradient id="efficiencyBarGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366f1" stopOpacity={0.8}/>
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0.2}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" className="text-base-content opacity-10" />
            
            <XAxis 
              dataKey="year" 
              stroke="currentColor" 
              className="text-base-content/40 font-mono text-[10px]"
              tickLine={false}
              axisLine={false}
              tickMargin={12}
            />
            
            <YAxis 
              yAxisId="left" 
              orientation="left" 
              stroke="currentColor" 
              className="text-base-content/40 font-mono text-[10px]"
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => (v >= 1000 ? `${(v / 1000).toFixed(0)}k` : v)}
            />
            
            <YAxis 
              yAxisId="right" 
              orientation="right" 
              stroke="#10b981" 
              fontSize={10}
              tickLine={false}
              axisLine={false}
            />
            
            <Tooltip content={<CustomTooltip />} />
            
            <Legend 
              verticalAlign="top" 
              align="right" 
              iconType="circle"
              wrapperStyle={{ paddingBottom: '25px', fontSize: '9px', textTransform: 'uppercase', letterSpacing: '1px' }} 
            />
            
            <Bar 
              yAxisId="left" 
              dataKey="employees" 
              fill="url(#efficiencyBarGrad)"
              name="Headcount" 
              radius={[2, 2, 0, 0]} 
              barSize={30}
            />
            
            <Line 
              yAxisId="right" 
              type="monotone" 
              dataKey="avgProductivity" 
              stroke="#10b981" 
              name="Tons/Hour" 
              strokeWidth={2} 
              dot={{ r: 3, fill: '#10b981', strokeWidth: 0 }}
              activeDot={{ r: 5, stroke: '#10b981', strokeWidth: 2, fill: 'oklch(var(--b1))' }}
              filter="url(#glow)"
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}