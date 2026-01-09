export interface Coin {
  id: string;
  symbol: string;
  name: string;
  price: number;
  change24h: number;
  volume24h: number;
  high24h: number;
  low24h: number;
}

export interface ChartDataPoint {
  time: string;
  price: number;
  volume: number;
}

export interface Order {
  id: string;
  price: number;
  amount: number;
  total: number;
  type: 'buy' | 'sell';
}

export interface UserAsset {
  symbol: string;
  amount: number;
  averageBuyPrice: number;
}

export interface UserState {
  balance: number; // USD (USDT equivalent)
  assets: UserAsset[];
}

export interface MarketAnalysis {
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
  summary: string;
  riskLevel: 'High' | 'Medium' | 'Low';
  timestamp: number;
}
