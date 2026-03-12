import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../services/api';

// Static mapping for Natural Gas locations
export const GAS_AREAS = [
  { id: 'ALL', name: 'United States' },
  { id: 'SCA', name: 'California' },
  { id: 'SLA', name: 'Louisiana' },
  { id: 'SOH', name: 'Ohio' },
  { id: 'SPA', name: 'Pennsylvania' },
  { id: 'STX', name: 'Texas' },
  { id: 'SWY', name: 'Wyoming' },
  { id: 'RGC', name: 'Gulf of Mexico' },
];

export const useDashboardStore = create(
  persist(
    (set, get) => ({
      // --- CORE STATE ---
      selectedCommodity: 'Coal',
      isLoading: false,
      error: null,
      theme: 'dim',

      // --- DATA ARRAYS ---
      coalProduction: [],
      coalReserves: [],
      coalConsumption: [],
      gasProduction: [],
      gasReserves: [],
      gasConsumption: [],
      gasStorage: [],

      // --- FILTERS ---
      filters: {
        startYear: 2018,
        endYear: 2024,
        state: 'ALL', 
        mineType: 'ALL'
      },

      // --- ACTIONS ---
      setCommodity: (commodity) => {
        set({ selectedCommodity: commodity });
        // Reset state filter when switching commodities to avoid ID mismatches
        set((state) => ({ filters: { ...state.filters, state: 'ALL' } }));
        commodity === 'Coal' ? get().fetchCoalData() : get().fetchGasData();
      },

      setFilter: (key, value) => {
        set((state) => ({
          filters: { ...state.filters, [key]: value }
        }));
        
        const { selectedCommodity, fetchCoalData, fetchGasData } = get();
        selectedCommodity === 'Coal' ? fetchCoalData() : fetchGasData();
      },

      toggleTheme: () => {
        const newTheme = get().theme === 'dim' ? 'light' : 'dim';
        set({ theme: newTheme });
        document.documentElement.setAttribute('data-theme', newTheme);
      },

      initTheme: () => {
        document.documentElement.setAttribute('data-theme', get().theme);
      },

      // --- FETCH COAL ---
      fetchCoalData: async () => {
        const { filters } = get();
        set({ isLoading: true, error: null });

        const prodFacets = filters.state !== 'ALL' ? `&facets[stateRegionId][]=${filters.state}` : '';
        const mineFacet = filters.mineType !== 'ALL' ? `&facets[mineTypeId][]=${filters.mineType}` : '';
        const consFacets = filters.state !== 'ALL' ? `&facets[location][]=${filters.state}` : '';
        const resFacets = filters.state !== 'ALL' ? `&facets[stateId][]=${filters.state}` : '';

        try {
          const [prodRes, consRes, resRes] = await Promise.all([
            api.get(`coal/aggregate-production/data/?frequency=annual&data[0]=production&data[1]=productivity&data[2]=average-employees&start=${filters.startYear}&end=${filters.endYear}${prodFacets}${mineFacet}&sort[0][column]=period&sort[0][direction]=asc&length=2000`),
            api.get(`coal/consumption-and-quality/data/?frequency=annual&data[0]=consumption&data[1]=stocks&data[2]=heat-content&data[3]=sulfur-content&start=${filters.startYear}&end=${filters.endYear}${consFacets}&sort[0][column]=period&sort[0][direction]=asc&length=2000`),
            api.get(`coal/reserves-capacity/data/?frequency=annual&data[0]=recoverable-reserves&start=${filters.startYear}&end=${filters.endYear}${resFacets}&sort[0][column]=period&sort[0][direction]=asc&length=2000`)
          ]);

          set({ 
            coalProduction: prodRes.data.response.data,
            coalConsumption: consRes.data.response.data,
            coalReserves: resRes.data.response.data,
            isLoading: false 
          });
        } catch (error) {
          set({ error: error.message, isLoading: false });
        }
      },

      // --- FETCH GAS ---
      fetchGasData: async () => {
        const { filters } = get();
        set({ isLoading: true, error: null });
        
        const start = filters.startYear.toString();
        const end = filters.endYear.toString();
        
        // Use duoarea for Gas geography filtering
        const gasFacets = filters.state !== 'ALL' ? `&facets[duoarea][]=${filters.state}` : '';

        try {
          const [prod, res, cons, stor] = await Promise.all([
            api.get(`natural-gas/prod/oilwells/data/?frequency=annual&data[0]=value&start=${start}&end=${end}${gasFacets}&sort[0][column]=period&sort[0][direction]=asc`),
            api.get(`natural-gas/enr/sum/data/?frequency=annual&data[0]=value&start=${start}&end=${end}${gasFacets}&sort[0][column]=period&sort[0][direction]=asc`),
            api.get(`natural-gas/cons/sum/data/?frequency=annual&data[0]=value&start=${start}&end=${end}${gasFacets}&sort[0][column]=period&sort[0][direction]=asc`),
            api.get(`natural-gas/stor/cap/data/?frequency=annual&data[0]=value&start=${start}&end=${end}${gasFacets}&sort[0][column]=period&sort[0][direction]=asc`)
          ]);

          set({
            gasProduction: prod.data.response.data,
            gasReserves: res.data.response.data,
            gasConsumption: cons.data.response.data,
            gasStorage: stor.data.response.data,
            isLoading: false
          });
        } catch (error) {
          set({ error: error.message, isLoading: false });
        }
      },
    }),
    {
      name: 'eia-dashboard-settings',
      partialize: (state) => ({ theme: state.theme, selectedCommodity: state.selectedCommodity }),
    }
  )
);