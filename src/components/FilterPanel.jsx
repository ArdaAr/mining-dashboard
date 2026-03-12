import { useDashboardStore, GAS_AREAS } from '../store/useDashboardStore';
import { MapPin, Calendar, HardHat } from 'lucide-react';

export default function FilterPanel() {
  const { filters, setFilter, selectedCommodity } = useDashboardStore();

  // Coal specific locations
  const coalStates = [
    // { id: 'ALL', name: 'All States' },
    { id: 'AL', name: 'Alabama' },  
    { id: 'IL', name: 'Illinois' },
    { id: 'KY', name: 'Kentucky' },
    { id: 'PA', name: 'Pennsylvania' },
    { id: 'TX', name: 'Texas' },
    { id: 'WV', name: 'West Virginia' },
    { id: 'WY', name: 'Wyoming' }
  ];

  // Choose which list to show based on commodity
  const locations = selectedCommodity === 'Coal' ? coalStates : GAS_AREAS;

  return (
    <div className="space-y-6">
      {/* 1. Geography Filter */}
      <div className="form-control w-full">
        <label className="label gap-2 justify-start">
          <MapPin size={14} className="opacity-50" />
          <span className="label-text text-xs font-bold uppercase opacity-60">Region / State</span>
        </label>
        <select 
          className="select select-bordered select-sm w-full bg-base-200"
          value={filters.state}
          onChange={(e) => setFilter('state', e.target.value)}
        >
          {locations.map(loc => (
            <option key={loc.id} value={loc.id}>{loc.name}</option>
          ))}
        </select>
      </div>

      {/* 2. Year Filters */}
      <div className="grid grid-cols-2 gap-2">
        <div className="form-control">
          <label className="label gap-2 justify-start">
            <Calendar size={14} className="opacity-50" />
            <span className="label-text text-xs font-bold uppercase opacity-60">Start</span>
          </label>
          <input 
            type="number" 
            className="input input-bordered input-sm w-full bg-base-200"
            value={filters.startYear}
            onChange={(e) => setFilter('startYear', e.target.value)}
          />
        </div>
        <div className="form-control">
          <label className="label gap-2 justify-start">
            <Calendar size={14} className="opacity-50" />
            <span className="label-text text-xs font-bold uppercase opacity-60">End</span>
          </label>
          <input 
            type="number" 
            className="input input-bordered input-sm w-full bg-base-200"
            value={filters.endYear}
            onChange={(e) => setFilter('endYear', e.target.value)}
          />
        </div>
      </div>

      {/* 3. Conditional Filter: Mine Type (Only for Coal) */}
      {selectedCommodity === 'Coal' && (
        <div className="form-control w-full">
          <label className="label gap-2 justify-start">
            <HardHat size={14} className="opacity-50" />
            <span className="label-text text-xs font-bold uppercase opacity-60">Mine Type</span>
          </label>
          <select 
            className="select select-bordered select-sm w-full bg-base-200"
            value={filters.mineType}
            onChange={(e) => setFilter('mineType', e.target.value)}
          >
            <option value="ALL">All Types</option>
            <option value="S">Surface</option>
            <option value="U">Underground</option>
          </select>
        </div>
      )}
    </div>
  );
}