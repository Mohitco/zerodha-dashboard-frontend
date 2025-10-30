export const watchlist = [
  { symbol: 'RELIANCE', price: 2510 },
  { symbol: 'TCS', price: 3550 },
  { symbol: 'HDFC', price: 1720 },
  { symbol: 'INFY', price: 1490 },
  { symbol: 'ADANIPORTS', price: 820 },
];

export const holdings = [
  { name: 'RELIANCE', qty: 10, avg: 2300, ltp: 2510 },
  { name: 'TCS', qty: 5, avg: 3100, ltp: 3550 },
  { name: 'HDFC', qty: 8, avg: 1600, ltp: 1720 },
];

export const orders = [
  { id: 1, company: 'TCS', type: 'BUY', qty: 10, price: 3500, status: 'Completed' },
  { id: 2, company: 'INFY', type: 'SELL', qty: 5, price: 1480, status: 'Pending' },
  { id: 3, company: 'HDFC', type: 'BUY', qty: 15, price: 1720, status: 'Completed' },
];
