import React from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export default function ProfilePage() {
  const user = {
    name: "Aadarsh Kumar",
    email: "aadarsh@example.com",
    phone: "+91 9876543210",
    joined: "January 2024",
    totalValue: 865000,
    invested: 720000,
  };

  const profitLoss = user.totalValue - user.invested;
  const profitPercent = ((profitLoss / user.invested) * 100).toFixed(2);

  const portfolioGrowth = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Portfolio Value (₹)",
        data: [720000, 740000, 760000, 810000, 840000, 865000],
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59,130,246,0.2)",
        tension: 0.4,
      },
    ],
  };

  const transactions = [
    { id: 1, stock: "RELIANCE", type: "Buy", qty: 10, price: 2900, date: "2025-10-25" },
    { id: 2, stock: "TCS", type: "Sell", qty: 5, price: 3650, date: "2025-10-26" },
    { id: 3, stock: "HDFC", type: "Buy", qty: 12, price: 1700, date: "2025-10-28" },
  ];

  return (
    <div className="p-6 bg-white dark:bg-gray-900 rounded-xl shadow-md">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">
            {user.name}
          </h1>
          <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
          <p className="text-gray-600 dark:text-gray-300">{user.phone}</p>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Joined {user.joined}</p>
        </div>

        <div className="mt-4 md:mt-0 text-center md:text-right">
          <p className="text-gray-500 dark:text-gray-400">Portfolio Value</p>
          <h2 className="text-3xl font-bold text-green-500">₹{user.totalValue.toLocaleString()}</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Invested ₹{user.invested.toLocaleString()}
          </p>
          <p
            className={`font-semibold ${
              profitLoss >= 0 ? "text-green-500" : "text-red-500"
            }`}
          >
            {profitLoss >= 0 ? "+" : ""}
            ₹{profitLoss.toLocaleString()} ({profitPercent}%)
          </p>
        </div>
      </div>

      {/* Portfolio Chart */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md mb-8">
        <h2 className="text-lg font-semibold mb-3">Portfolio Growth</h2>
        <Line data={portfolioGrowth} />
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-green-100 dark:bg-green-900 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-green-700 dark:text-green-300">Total Buy</h3>
          <p className="text-2xl font-bold text-green-600 dark:text-green-400">₹4,25,000</p>
        </div>
        <div className="bg-red-100 dark:bg-red-900 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-red-700 dark:text-red-300">Total Sell</h3>
          <p className="text-2xl font-bold text-red-600 dark:text-red-400">₹3,10,000</p>
        </div>
        <div className="bg-blue-100 dark:bg-blue-900 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300">Total Holdings</h3>
          <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">₹8,65,000</p>
        </div>
        <div className="bg-yellow-100 dark:bg-yellow-900 p-4 rounded-lg text-center">
          <h3 className="text-lg font-semibold text-yellow-700 dark:text-yellow-300">
            Profit / Loss
          </h3>
          <p
            className={`text-2xl font-bold ${
              profitLoss >= 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
            }`}
          >
            ₹{profitLoss.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Transactions */}
      <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-md">
        <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th>Date</th>
              <th>Stock</th>
              <th>Type</th>
              <th>Qty</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr
                key={t.id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                <td>{t.date}</td>
                <td>{t.stock}</td>
                <td
                  className={`font-semibold ${
                    t.type === "Buy" ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {t.type}
                </td>
                <td>{t.qty}</td>
                <td>₹{t.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
