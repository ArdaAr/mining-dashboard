import { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import CommodityChart from './components/CommodityChart';
import SummaryCards from './components/SummaryCards'; 
import { Menu } from 'lucide-react'; 
import { useDashboardStore } from './store/useDashboardStore';
import DataTable from './components/DataTable';
import EfficiencyChart from './components/EfficiencyChart';
import TopProducersChart from './components/TopProducersChart';
import GasTrendChart from './components/GasTrendChart';
import QualityChart from './components/QualityChart';
import InventoryChart from './components/InventoryChart';
import GasReservesChart from './components/GasReservesChart';
import GasStorageChart from './components/GasStorageChart';
import TelemetryHeader from './components/TelemetryHeader';
import MiningLoader from './components/MiningLoader';

function App() {
  const { 
    isLoading,
    fetchCoalData, 
    fetchGasData, 
    initTheme, 
    selectedCommodity 
  } = useDashboardStore();

  useEffect(() => {
    initTheme();
    if (selectedCommodity === 'Coal') {
      fetchCoalData();
    } else {
      fetchGasData();
    }
  }, [selectedCommodity, fetchCoalData, fetchGasData, initTheme]);

  return (
    // FIX 1: Use h-screen + overflow-hidden to create a "Fixed Viewport" shell
    <div className="h-screen w-full bg-base-200 flex flex-col font-sans text-base-content overflow-hidden relative mining-bg">
      
      {isLoading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-base-300/40 backdrop-blur-xl lg:hidden">
          <MiningLoader />
        </div>
      )}

      {/* HEADER: flex-none ensures it never shrinks or scrolls */}
      <div className={`flex-none relative z-30 transition-all duration-500 ${isLoading ? 'blur-md lg:blur-none' : 'blur-none'}`}>
        <TelemetryHeader />
        <header className="navbar bg-base-100/80 backdrop-blur-md px-4 lg:px-6 border-b border-primary/20 shadow-lg">
          <div className="flex-1 flex items-center gap-2 lg:gap-4">
            <label htmlFor="app-drawer" className="btn btn-ghost btn-sm lg:hidden">
              <Menu size={20} />
            </label>
            <div className="flex flex-col leading-none">
              <a className="text-sm lg:text-xl font-black tracking-tighter uppercase italic bg-gradient-to-r from-base-content to-base-content/60 bg-clip-text text-transparent">
                EIA Intelligence <span className="text-primary">Terminal</span>
              </a>
              <span className="text-[8px] lg:text-[10px] font-mono text-primary/70 tracking-widest uppercase mt-1">
                Operational Interface v3.2
              </span>
            </div>
          </div>
          <div className="flex-none gap-3">
            <div className="avatar placeholder">
              <div className="bg-base-300 text-primary rounded-full w-8 h-8 border border-primary/40 flex items-center justify-center">
                <span className="text-xs font-black">WK</span>
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* MAIN BODY: flex-1 min-h-0 is the secret to making internal scrolling work */}
      <div className="drawer lg:drawer-open flex-1 min-h-0 overflow-hidden">
        <input id="app-drawer" type="checkbox" className="drawer-toggle" />
        
        {/* FIX 2: Added overflow-y-auto to drawer-content and a large pb-40 to the inner wrapper */}
        <main className="drawer-content flex flex-col h-full overflow-y-auto relative scrollbar-hide">
          <div className="p-4 lg:p-8 space-y-6 lg:space-y-8 pb-40">
            {isLoading && (
              <div className="absolute inset-0 z-50 hidden lg:flex items-center justify-center bg-base-300/60 backdrop-blur-md">
                <div className="sticky top-1/2 -translate-y-1/2">
                  <MiningLoader />
                </div>
              </div>
            )}

            <div className={`transition-all duration-500 space-y-6 lg:space-y-8 ${isLoading ? 'opacity-30 blur-sm' : 'opacity-100 blur-0'}`}>
              <SummaryCards />
              
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse"></div>
                <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] opacity-60">Live Production Metrics</h3>
              </div>

              {selectedCommodity === 'Coal' ? (
                <>
                  <div className="card bg-base-100 p-4 lg:p-6 border border-base-content/10 shadow-sm"><CommodityChart /></div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><EfficiencyChart /><QualityChart /></div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><InventoryChart /><TopProducersChart /></div> 
                </>
              ) : (
                <>
                  <div className="card bg-base-100 p-4 lg:p-6 border border-base-content/10 shadow-sm"><GasTrendChart /></div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6"><GasReservesChart /><GasStorageChart /></div>
                </>
              )}

              {/* FIX 3: Ensure DataTable is inside the scrollable wrapper with room to breathe */}
              <div className="block">
                <DataTable />
              </div>
            </div>
          </div>
        </main>

        <div className="drawer-side z-40 h-full">
          <label htmlFor="app-drawer" className="drawer-overlay"></label>
          {/* FIX 4: Ensured Sidebar has h-full and internal padding to show the footer protocol labels */}
          <div className="w-80 h-full bg-base-100 border-r border-base-content/10 flex flex-col overflow-y-auto scrollbar-hide shadow-2xl">
            <div className="flex-1 flex flex-col pb-10">
              <Sidebar />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;