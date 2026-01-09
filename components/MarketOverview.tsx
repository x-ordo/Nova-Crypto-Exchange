import React, { useState } from 'react';
import { Coin } from '../types';
import { Search } from 'lucide-react';

interface MarketOverviewProps {
  coins: Coin[];
  selectedCoinId: string;
  onSelectCoin: (id: string) => void;
}

const MarketOverview: React.FC<MarketOverviewProps> = ({ coins, selectedCoinId, onSelectCoin }) => {
  const [activeTab, setActiveTab] = useState('KRW');

  return (
    <div className="flex flex-col h-full bg-white dark:bg-crypto-card border-l border-crypto-border">
      {/* Search & Tabs */}
      <div className="flex flex-col bg-white dark:bg-crypto-card border-b border-crypto-border">
         <div className="relative p-2 border-b border-crypto-border">
          <Search className="absolute left-4 top-3.5 text-crypto-muted" size={14} />
          <input 
            type="text" 
            placeholder="코인명/심볼 검색" 
            className="w-full bg-gray-100 dark:bg-[#12161f] text-sm text-crypto-text rounded-sm pl-9 pr-3 py-1.5 focus:outline-none border border-transparent focus:border-crypto-dark placeholder-gray-500"
          />
        </div>
        <div className="flex text-xs font-medium text-center text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-crypto-card">
            {['KRW', 'BTC', 'USDT', '관심'].map(tab => (
                <div 
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 py-2 cursor-pointer border-r border-crypto-border last:border-r-0 hover:bg-gray-100 dark:hover:bg-crypto-hover transition-colors ${activeTab === tab ? 'bg-white dark:bg-crypto-card text-[#093687] dark:text-blue-400 font-bold border-b border-white dark:border-crypto-card' : 'border-b border-crypto-border'}`}
                >
                    {tab}
                </div>
            ))}
        </div>
      </div>
      
      {/* Table Header */}
      <div className="flex text-[11px] text-crypto-muted px-3 py-1.5 bg-gray-50 dark:bg-[#1C212E] border-b border-crypto-border">
        <span className="w-[36%]">한글명</span>
        <span className="w-[24%] text-right">현재가</span>
        <span className="w-[20%] text-right">전일대비</span>
        <span className="w-[20%] text-right">거래대금</span>
      </div>

      {/* Coin List */}
      <div className="flex-1 overflow-y-auto custom-scrollbar bg-white dark:bg-crypto-card">
        {coins.map((coin) => {
            const isUp = coin.change24h > 0;
            const isDown = coin.change24h < 0;
            const colorClass = isUp ? 'text-crypto-up' : isDown ? 'text-crypto-down' : 'text-gray-500';

            return (
              <div 
                key={coin.id}
                onClick={() => onSelectCoin(coin.id)}
                className={`flex items-center px-3 py-2 cursor-pointer border-b border-gray-100 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-[#252b3b] h-[45px] transition-colors ${selectedCoinId === coin.id ? 'bg-gray-100 dark:bg-[#252b3b]' : ''}`}
              >
                <div className="w-[36%] flex flex-col justify-center leading-tight">
                   <span className="font-bold text-[13px] text-gray-800 dark:text-gray-200">{coin.name}</span>
                   <span className="text-[10px] text-gray-400">{coin.symbol}/KRW</span>
                </div>
                <div className={`w-[24%] text-right text-[13px] font-bold ${colorClass}`}>
                    {coin.price.toLocaleString()}
                </div>
                <div className={`w-[20%] text-right text-[12px] ${colorClass}`}>
                     <div className="flex flex-col leading-none gap-0.5">
                        <span>{coin.change24h > 0 ? '+' : ''}{coin.change24h.toFixed(2)}%</span>
                     </div>
                </div>
                 <div className="w-[20%] text-right text-[11px] text-gray-600 dark:text-gray-400">
                    <span className="block">{Math.floor(coin.volume24h / 1000).toLocaleString()}백만</span>
                </div>
              </div>
            );
        })}
      </div>
    </div>
  );
};

export default MarketOverview;