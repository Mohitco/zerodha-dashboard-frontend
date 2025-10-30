import React from 'react';

export default function Holdings({ items }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
      <h2 className="text-lg font-bold mb-3">Holdings</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b border-gray-700">
            <th>Company</th>
            <th>Qty</th>
            <th>Avg</th>
            <th>LTP</th>
            <th>P/L</th>
          </tr>
        </thead>
        <tbody>
          {items.map((h) => (
            <tr key={h.name} className="border-b border-gray-700">
              <td>{h.name}</td>
              <td>{h.qty}</td>
              <td>₹{h.avg}</td>
              <td>₹{h.ltp}</td>
              <td
                className={
                  h.ltp > h.avg ? 'text-green-500' : 'text-red-500'
                }
              >
                ₹{(h.ltp - h.avg) * h.qty}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
