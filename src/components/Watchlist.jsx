import React, { useState } from "react";
import StockChart from "./StockChart";
import CompanyTable from "./CompanyTable";

export default function Watchlist() {
  const [selected, setSelected] = useState("RELIANCE");
  const [chartType, setChartType] = useState("line");

  const stockData = {
    RELIANCE: [2900, 2930, 2970, 2950, 2990],
    TCS: [3650, 3680, 3700, 3690, 3720],
    INFY: [1450, 1465, 1440, 1455, 1470],
    HDFC: [1680, 1700, 1695, 1710, 1730],
    HCL: [1260, 1275, 1265, 1280, 1295],
    WIPRO: [480, 490, 495, 492, 505],
  };

  const companies = [
    { name: "RELIANCE", price: 2990, growth: 3.2 },
    { name: "TCS", price: 3720, growth: 2.1 },
    { name: "INFY", price: 1470, growth: 1.8 },
    { name: "HDFC", price: 1730, growth: 2.9 },
    { name: "HCL", price: 1295, growth: 1.4 },
    { name: "WIPRO", price: 505, growth: 3.7 },
  ];

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-green-600">Stock Watchlist</h1>
        <div className="space-x-3">
          <button
            onClick={() => setChartType("line")}
            className={`px-3 py-1 rounded-md font-medium ${
              chartType === "line"
                ? "bg-green-500 text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          >
            Line
          </button>
          <button
            onClick={() => setChartType("bar")}
            className={`px-3 py-1 rounded-md font-medium ${
              chartType === "bar"
                ? "bg-green-500 text-white"
                : "bg-gray-200 dark:bg-gray-700"
            }`}
          >
            Bar
          </button>
        </div>
      </div>

      <StockChart
        selected={selected}
        stockData={stockData}
        chartType={chartType}
      />

      <CompanyTable companies={companies} onSelect={setSelected} />
    </div>
  );
}
