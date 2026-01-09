import { Coin } from './types';

export const INITIAL_COINS: Coin[] = [
  { id: 'bitcoin', symbol: 'BTC', name: 'Bitcoin', price: 96500.00, change24h: 2.5, volume24h: 45000, high24h: 98000, low24h: 95000 },
  { id: 'ethereum', symbol: 'ETH', name: 'Ethereum', price: 3450.00, change24h: -1.2, volume24h: 220000, high24h: 3550, low24h: 3400 },
  { id: 'solana', symbol: 'SOL', name: 'Solana', price: 185.50, change24h: 5.8, volume24h: 1500000, high24h: 190, low24h: 175 },
  { id: 'ripple', symbol: 'XRP', name: 'Ripple', price: 0.62, change24h: 0.5, volume24h: 89000000, high24h: 0.65, low24h: 0.60 },
  { id: 'cardano', symbol: 'ADA', name: 'Cardano', price: 0.45, change24h: -0.8, volume24h: 45000000, high24h: 0.48, low24h: 0.44 },
  { id: 'dogecoin', symbol: 'DOGE', name: 'Dogecoin', price: 0.16, change24h: 12.4, volume24h: 300000000, high24h: 0.18, low24h: 0.14 },
];

export const INITIAL_USER_BALANCE = 50000; // 50k USDT simulated