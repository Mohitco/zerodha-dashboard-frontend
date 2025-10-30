import React from 'react';

export default function Orders({ items }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
      <h2 className="text-lg font-bold mb-3">Orders</h2>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left border-b border-gray-700">
            <th>ID</th>
            <th>Company</th>
            <th>Type</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {items.map((o) => (
            <tr key={o.id} className="border-b border-gray-700">
              <td>{o.id}</td>
              <td>{o.company}</td>
              <td
                className={o.type === 'BUY' ? 'text-green-500' : 'text-red-500'}
              >
                {o.type}
              </td>
              <td>{o.qty}</td>
              <td>₹{o.price}</td>
              <td>{o.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
