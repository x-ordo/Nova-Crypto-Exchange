import { ChartDataPoint, Order } from '../types';

// Helper to generate random walk prices
export const generateNextPrice = (currentPrice: number, volatility: number = 0.002): number => {
  const change = currentPrice * volatility * (Math.random() - 0.5);
  return Number((currentPrice + change).toFixed(2));
};

// Generate initial chart data (past 60 minutes)
export const generateInitialChartData = (basePrice: number): ChartDataPoint[] => {
  const data: ChartDataPoint[] = [];
  let currentPrice = basePrice;
  const now = new Date();

  for (let i = 60; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 60000);
    currentPrice = generateNextPrice(currentPrice, 0.005);
    data.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      price: currentPrice,
      volume: Math.floor(Math.random() * 1000) + 50
    });
  }
  return data;
};

// Generate Mock Order Book
export const generateOrderBook = (currentPrice: number): { bids: Order[], asks: Order[] } => {
  const bids: Order[] = [];
  const asks: Order[] = [];
  
  // Generate Asks (Sell orders) - Price > Current
  for(let i=0; i<8; i++) {
    const price = currentPrice + (currentPrice * 0.0005 * (i + 1));
    asks.unshift({
      id: `ask-${i}`,
      price: Number(price.toFixed(2)),
      amount: Number((Math.random() * 2).toFixed(4)),
      total: 0, // Calculated in component
      type: 'sell'
    });
  }

  // Generate Bids (Buy orders) - Price < Current
  for(let i=0; i<8; i++) {
    const price = currentPrice - (currentPrice * 0.0005 * (i + 1));
    bids.push({
      id: `bid-${i}`,
      price: Number(price.toFixed(2)),
      amount: Number((Math.random() * 2).toFixed(4)),
      total: 0, 
      type: 'buy'
    });
  }

  return { bids, asks };
};
