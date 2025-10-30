import React from "react";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { holdings, orders } from "../data/mockData.js";
import Holdings from "../components/Holdings";
import Orders from "../components/Orders.jsx";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  BarElement,
  Tooltip,
  Legend
);

export default function Dashboard() {
  const marketGrowthData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      {
        label: "Market Growth (NIFTY 50 Index)",
        data: [19850, 19920, 20010, 19900, 20080],
        borderColor: "#10b981",
        backgroundColor: "rgba(16,185,129,0.3)",
        pointBackgroundColor: "#10b981",
        fill: true,
        tension: 0.4,
      },
    ],
  };

  const marketGrowthOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" },
      tooltip: {
        backgroundColor: "#111827",
        titleColor: "#fff",
        bodyColor: "#fff",
      },
    },
    scales: {
      x: { grid: { color: "rgba(0,0,0,0.05)" } },
      y: { grid: { color: "rgba(0,0,0,0.05)" } },
    },
  };

  const barData = {
    labels: ["RELIANCE", "TCS", "INFY", "HDFC", "ICICI"],
    datasets: [
      {
        label: "Stock Gain/Loss (₹)",
        data: [4000, 3500, -1500, 2500, -800],
        backgroundColor: [
          "#22c55e",
          "#22c55e",
          "#ef4444",
          "#22c55e",
          "#ef4444",
        ],
      },
    ],
  };

  const positionsData = {
    labels: [
      "11th 23MAY 18650 CE (NRML)",
      "GOLDPETAL 23MAY FUT (NRML)",
      "IDFCFIRSTB (CNC)",
      "11th 23MAY 17300 PE (MIS)",
      "11th 23MAY 18750 CE (NRML)",
      "USDINR 23MAY FUT (NRML)",
      "11th 23MAY 18700 CE (NRML)",
      "USDINR 23JUN FUT (NRML)",
    ],
    datasets: [
      {
        label: "Position P&L (₹)",
        data: [1200, -500, 800, -700, 400, 900, -200, 600],
        backgroundColor: [
          "#22c55e",
          "#ef4444",
          "#22c55e",
          "#ef4444",
          "#22c55e",
          "#22c55e",
          "#ef4444",
          "#22c55e",
        ],
      },
    ],
  };

  const positionsOptions = {
    indexAxis: "y",
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" },
      tooltip: { enabled: true },
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { display: false } },
    },
  };

  return (
    <div className="space-y-8 w-full max-w-full overflow-x-hidden">
      <h1 className="text-2xl font-semibold px-2 md:px-0">Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Market Growth Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md w-full h-[300px] sm:h-[350px] md:h-[400px]">
          <h2 className="mb-3 font-semibold">Market Growth (NIFTY 50)</h2>
          <div className="h-full w-full">
            <Line data={marketGrowthData} options={marketGrowthOptions} />
          </div>
        </div>

        {/* Stock Performance Bar Chart */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md w-full h-[300px] sm:h-[350px] md:h-[400px]">
          <h2 className="mb-3 font-semibold">Stock Performance</h2>
          <div className="h-full w-full">
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        {/* Horizontal Positions Graph */}
        <div className="col-span-1 md:col-span-2 bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md w-full h-[400px] sm:h-[450px]">
          <h2 className="mb-3 font-semibold">Positions (8)</h2>
          <div className="h-full w-full">
            <Bar data={positionsData} options={positionsOptions} />
          </div>
        </div>

        <div className="col-span-1 md:col-span-2 space-y-4">
          <Holdings items={holdings} />
          <Orders items={orders} />
        </div>
      </div>
    </div>
  );
}
