import { Treemap, ResponsiveContainer, Tooltip } from 'recharts';
import { useDashboardStore } from '../store/useDashboardStore';
import { useMemo } from 'react';

export default function StateDistribution() {
  const { coalProduction } = useDashboardStore();

  const data = useMemo(() => {
    // Get the latest year only for the distribution map
    const latestYear = Math.max(...coalProduction.map(d => parseInt(d.period)));
    
    return coalProduction
      .filter(d => parseInt(d.period) === latestYear)
      .map(d => ({
        name: d.stateRegionId,
        size: parseFloat(d.production) || 0
      }))
      .filter(d => d.size > 0);
  }, [coalProduction]);

  return (
    <div className="h-80 w-full">
      <h3 className="text-sm font-bold uppercase opacity-60 mb-4">Production Share by State (Latest Year)</h3>
      <ResponsiveContainer width="100%" height="100%">
        <Treemap
          data={data}
          dataKey="size"
          aspectRatio={4 / 3}
          stroke="#1f2937"
          fill="#8b5cf6"
        >
          <Tooltip 
            contentStyle={{ backgroundColor: '#1f2937', border: 'none', color: '#fff' }}
            formatter={(value) => [new Intl.NumberFormat().format(value) + " Tons", "Production"]}
          />
        </Treemap>
      </ResponsiveContainer>
    </div>
  );
}