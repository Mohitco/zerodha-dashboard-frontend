import React from 'react';

export default function Portfolio() {
  const holdings = [
    { name: 'TCS', qty: 10, avg: 3300, ltp: 3550 },
    { name: 'INFY', qty: 20, avg: 1350, ltp: 1490 },
    { name: 'HDFC', qty: 15, avg: 1600, ltp: 1750 },
  ];

  const total = holdings.reduce((a, h) => a + (h.ltp - h.avg) * h.qty, 0);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Portfolio Summary</h2>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <table className="w-full">
          <thead>
            <tr className="text-left border-b dark:border-gray-700">
              <th>Company</th><th>Qty</th><th>Avg</th><th>LTP</th><th>P/L</th>
            </tr>
          </thead>
          <tbody>
            {holdings.map(h => (
              <tr key={h.name} className="border-b dark:border-gray-700">
                <td>{h.name}</td>
                <td>{h.qty}</td>
                <td>₹{h.avg}</td>
                <td>₹{h.ltp}</td>
                <td className={h.ltp > h.avg ? 'text-green-500' : 'text-red-500'}>
                  ₹{(h.ltp - h.avg) * h.qty}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 font-semibold">Total Profit/Loss: ₹{total}</p>
      </div>
    </div>
  );
}
