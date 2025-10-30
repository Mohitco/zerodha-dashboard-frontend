import React from "react";

export default function CompanyTable({ companies, onSelect }) {
  return (
    <div className="overflow-x-auto mt-6">
      <table className="min-w-full bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <thead className="bg-green-600 text-white">
          <tr>
            <th className="py-3 px-4 text-left">Company</th>
            <th className="py-3 px-4 text-left">Current Price</th>
            <th className="py-3 px-4 text-left">Profit Growth (%)</th>
            <th className="py-3 px-4 text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((comp) => (
            <tr
              key={comp.name}
              className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition"
            >
              <td className="py-3 px-4 font-medium">{comp.name}</td>
              <td className="py-3 px-4">₹{comp.price}</td>
              <td
                className={`py-3 px-4 font-semibold ${
                  comp.growth > 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {comp.growth}%
              </td>
              <td className="py-3 px-4 text-center">
                <button
                  onClick={() => onSelect(comp.name)}
                  className="bg-green-500 text-white px-4 py-1 rounded-lg hover:bg-green-600 transition"
                >
                  Show Graph
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
