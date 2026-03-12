# ⛏️ EIA Intelligence Terminal v3.2

(Created by Whinar Kukuh Rizky Ardana - DCOE)

A high-performance, terminal-style analytics dashboard for monitoring energy sector commodities. This interface provides real-time telemetry and data visualization for coal production and natural gas storage metrics using the **EIA-V2-API**.

This Dashboard show data from The U.S. Energy Information Administration (https://www.eia.gov/opendata/) and the commodity to shown are COAL and GAS.

This app could be accessed in this link: https://mining-dashboard-eta.vercel.app/

## Project Constraint

COAL Section will shows these data:
1. Coal Production
2. Coal Shipments
3. Coal Reserve and Capacity
4. Coal Consumption

GAS Section will shows these data:
1. Gas Production
2. Gas Reserve
3. Gas Consumption
4. Gas Storage

to show an informative chart need to implement grouping or processing data from API. COAL has very big amount of data than GAS so sometimes COAL Section fetching and Displaying data little bit longer than GAS.

## 📂 Project Structure

```text
src/
├── components/          
│   ├── EfficiencyChart.jsx   
│   ├── GasStorageChart.jsx   
│   ├── TelemetryHeader.jsx   
│   └── MiningLoader.jsx     
│   └── CommodityChart.jsx     
│   └── DataTable.jsx     
│   └── FilterPanel.jsx     
│   └── GasReservesChart.jsx     
│   └── GasStorageChart.jsx     
│   └── GasTrendChart.jsx     
│   └── InventoryChart.jsx     
│   └── QualityChart.jsx     
│   └── Sidebar.jsx     
│   └── StateDistribution.jsx     
│   └── SummaryCards.jsx     
│   └── TopProducersChart.jsx     
├── store/               
│   ├── useDashboardStore.js   
├── services/               
│   ├── api.js   
├── assets/              
├── App.jsx              
└── main.jsx      

## 🚀 Tech Stack

* **Frontend:** React.js (Vite)
* **Styling:** Tailwind CSS + DaisyUI (Cyber/Terminal Theme)
* **Charts:** Recharts (Customized HUD-style components)
* **State Management:** Zustand
* **Icons:** Lucide-React
* **Deployment:** Vercel