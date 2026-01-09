import React, { useState, useEffect } from 'react';
import { Coin, UserState } from '../types';

interface TradeFormProps {
  coin: Coin;
  userState: UserState;
  onTrade: (type: 'buy' | 'sell', amount: number, price: number) => void;
}

const TradeForm: React.FC<TradeFormProps> = ({ coin, userState, onTrade }) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [price, setPrice] = useState<string>(coin.price.toString());
  const [amount, setAmount] = useState<string>('');
  
  useEffect(() => {
    setPrice(coin.price.toString());
  }, [coin.price]);

  const total = (parseFloat(amount || '0') * parseFloat(price || '0'));
  
  const maxBuy = userState.balance / parseFloat(price);
  const holding = userState.assets.find(a => a.symbol === coin.symbol)?.amount || 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) <= 0) return;
    onTrade(activeTab, parseFloat(amount), parseFloat(price));
    setAmount('');
  };

  const isBuy = activeTab === 'buy';
  const themeColor = isBuy ? 'bg-crypto-up' : 'bg-crypto-down';
  const textColor = isBuy ? 'text-crypto-up' : 'text-crypto-down';
  const borderColor = isBuy ? 'border-crypto-up' : 'border-crypto-down';

  return (
    <div className="bg-white dark:bg-crypto-card h-full flex flex-col">
      {/* Tabs */}
      <div className="flex border-b border-crypto-border">
        <button 
          onClick={() => setActiveTab('buy')}
          className={`flex-1 py-3 text-sm font-bold transition-all border-b-2 ${activeTab === 'buy' ? 'border-crypto-up text-crypto-up bg-red-50 dark:bg-red-900/10' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
        >
          매수
        </button>
        <button 
          onClick={() => setActiveTab('sell')}
          className={`flex-1 py-3 text-sm font-bold transition-all border-b-2 ${activeTab === 'sell' ? 'border-crypto-down text-crypto-down bg-blue-50 dark:bg-blue-900/10' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
        >
          매도
        </button>
        <button className="flex-1 py-3 text-sm font-medium text-gray-500 hover:text-gray-300 border-b-2 border-transparent">
            간편주문
        </button>
      </div>

      <div className="p-4 flex-1 overflow-y-auto">
        <div className="flex justify-between text-xs text-crypto-muted mb-4 font-medium">
             <span>{isBuy ? '주문가능' : '보유수량'}</span>
             <span className="text-gray-800 dark:text-white font-bold">
                 {isBuy 
                    ? `${Math.floor(userState.balance).toLocaleString()} KRW` 
                    : `${holding} ${coin.symbol}`
                 }
             </span>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            {/* Price Input */}
            <div className="flex items-center gap-2">
                <label className="w-16 text-xs text-gray-500 font-medium">주문가격</label>
                <div className={`flex-1 flex items-center border ${isBuy ? 'focus-within:border-crypto-up' : 'focus-within:border-crypto-down'} border-crypto-border rounded-sm bg-gray-50 dark:bg-[#12161f]`}>
                    <input 
                        type="number" 
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full bg-transparent p-2 text-sm text-right font-bold text-gray-800 dark:text-white focus:outline-none"
                    />
                     <span className="pr-3 text-xs text-gray-500">KRW</span>
                </div>
            </div>

            {/* Amount Input */}
            <div className="flex items-center gap-2">
                <label className="w-16 text-xs text-gray-500 font-medium">주문수량</label>
                <div className={`flex-1 flex items-center border ${isBuy ? 'focus-within:border-crypto-up' : 'focus-within:border-crypto-down'} border-crypto-border rounded-sm bg-gray-50 dark:bg-[#12161f]`}>
                    <input 
                        type="number" 
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0"
                        className="w-full bg-transparent p-2 text-sm text-right font-bold text-gray-800 dark:text-white focus:outline-none"
                    />
                     <span className="pr-3 text-xs text-gray-500">{coin.symbol}</span>
                </div>
            </div>

            {/* Percent Buttons */}
            <div className="flex gap-1 pl-[72px]">
                {[10, 25, 50, 100].map(pct => (
                    <button 
                    key={pct}
                    type="button"
                    onClick={() => {
                        const max = activeTab === 'buy' ? maxBuy : holding;
                        setAmount((max * (pct / 100)).toFixed(6));
                    }}
                    className="flex-1 bg-white dark:bg-crypto-card border border-crypto-border text-[11px] py-1 text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-sm transition-colors"
                    >
                        {pct}%
                    </button>
                ))}
            </div>

            {/* Total */}
            <div className="flex items-center gap-2 mt-2">
                <label className="w-16 text-xs text-gray-500 font-medium">주문총액</label>
                <div className="flex-1 flex items-center justify-end p-2">
                    <span className={`font-bold text-base ${textColor}`}>{Math.floor(total).toLocaleString()}</span>
                    <span className="ml-1 text-xs text-gray-500">KRW</span>
                </div>
            </div>

            {/* Action Button */}
            <button 
            type="submit"
            className={`w-full py-3 mt-4 rounded-sm font-bold text-white text-sm transition-opacity hover:opacity-90 ${themeColor}`}
            >
            {isBuy ? '매수' : '매도'}
            </button>
        </form>

        <div className="mt-6 border-t border-crypto-border pt-4">
            <div className="flex justify-between items-center mb-2">
                <span className="text-xs font-bold text-gray-500">미체결</span>
                <span className="text-xs text-gray-400">0 건</span>
            </div>
            <div className="h-20 flex items-center justify-center text-xs text-gray-500 bg-gray-50 dark:bg-[#12161f] rounded-sm">
                주문 내역이 없습니다.
            </div>
        </div>
      </div>
    </div>
  );
};

export default TradeForm;