import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function Portfolio() {
  const holdings = [
    { name: "RELIANCE", value: 120000, growth: 5.2 },
    { name: "TCS", value: 95000, growth: 3.8 },
    { name: "INFY", value: 75000, growth: -2.1 },
    { name: "HDFC", value: 88000, growth: 1.5 },
  ];

  const totalValue = holdings.reduce((a, h) => a + h.value, 0);
  const totalGrowth = (
    holdings.reduce((a, h) => a + h.growth, 0) / holdings.length
  ).toFixed(2);

  // Yearly profit data for chart
  const lineData = {
    labels: ["2019", "2020", "2021", "2022", "2023", "2024"],
    datasets: [
      {
        label: "Portfolio Growth (₹)",
        data: [250000, 310000, 380000, 420000, 480000, 550000],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.3)",
        tension: 0.3,
        fill: true,
      },
    ],
  };

  // Sector diversification bar chart
  const barData = {
    labels: ["IT", "Finance", "Energy", "Pharma", "Auto"],
    datasets: [
      {
        label: "Investment (₹ in thousands)",
        data: [150, 120, 100, 80, 60],
        backgroundColor: [
          "#3b82f6",
          "#10b981",
          "#f59e0b",
          "#ef4444",
          "#6366f1",
        ],
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="space-y-6">
      {/* Portfolio Summary */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-semibold mb-4">My Portfolio</h1>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">
          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Total Value</p>
            <p className="text-lg font-semibold">₹{totalValue.toLocaleString()}</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Avg Growth</p>
            <p
              className={`text-lg font-semibold ${
                totalGrowth > 0 ? "text-green-500" : "text-red-500"
              }`}
            >
              {totalGrowth}%
            </p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Stocks</p>
            <p className="text-lg font-semibold">{holdings.length}</p>
          </div>
          <div className="bg-gray-100 dark:bg-gray-700 p-4 rounded-lg">
            <p className="text-sm text-gray-500">Best Performer</p>
            <p className="text-lg font-semibold text-green-500">RELIANCE</p>
          </div>
        </div>
      </div>

      {/* Holdings Table */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold mb-4">Holdings</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-gray-700">
              <th>Stock</th>
              <th>Investment</th>
              <th>Growth</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map((h) => (
              <tr key={h.name} className="border-b border-gray-700">
                <td>{h.name}</td>
                <td>₹{h.value.toLocaleString()}</td>
                <td
                  className={
                    h.growth > 0 ? "text-green-500 font-medium" : "text-red-500 font-medium"
                  }
                >
                  {h.growth}%
                </td>
                <td>
                  {h.growth > 0 ? (
                    <span className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300 px-2 py-1 rounded text-xs">
                      Profit
                    </span>
                  ) : (
                    <span className="bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300 px-2 py-1 rounded text-xs">
                      Loss
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Yearly Portfolio Growth</h2>
          <Line data={lineData} />
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Sector Diversification</h2>
          <Bar data={barData} />
        </div>
      </div>
    </div>
  );
}
