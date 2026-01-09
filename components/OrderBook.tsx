import React from 'react';
import { Order } from '../types';

interface OrderBookProps {
  bids: Order[];
  asks: Order[];
  currentPrice: number;
  prevClose: number;
}

const OrderBook: React.FC<OrderBookProps> = ({ bids, asks, currentPrice, prevClose }) => {
  const maxTotal = Math.max(
      ...bids.map(o => o.amount), 
      ...asks.map(o => o.amount)
  );
  
  // Calculate change % for current price
  const changePercent = ((currentPrice - prevClose) / prevClose) * 100;
  const isUp = changePercent > 0;
  const colorClass = isUp ? 'text-crypto-up' : changePercent < 0 ? 'text-crypto-down' : 'text-gray-500';

  const renderRow = (order: Order, type: 'bid' | 'ask') => {
    const barWidth = `${(order.amount / maxTotal) * 100}%`;
    const bgColor = type === 'ask' ? 'bg-blue-50 dark:bg-blue-900/10' : 'bg-red-50 dark:bg-red-900/10';
    const barColor = type === 'ask' ? 'bg-blue-100 dark:bg-blue-700/30' : 'bg-red-100 dark:bg-red-700/30';
    const textColor = type === 'ask' ? 'text-crypto-down' : 'text-crypto-up';
    
    // Calculate price change for this order row relative to prev close
    const rowChange = ((order.price - prevClose) / prevClose) * 100;
    const rowColor = rowChange > 0 ? 'text-crypto-up' : rowChange < 0 ? 'text-crypto-down' : 'text-gray-500';

    return (
      <div key={order.id} className={`flex items-center text-xs h-[30px] relative cursor-pointer border-b border-gray-100 dark:border-gray-800 ${bgColor}`}>
         {/* Price Column */}
         <div className={`flex-1 pl-2 font-bold font-mono z-10 ${rowColor} flex justify-between pr-2 items-center border-r border-gray-200 dark:border-gray-700`}>
            <span>{order.price.toLocaleString()}</span>
            <span className="text-[10px] font-normal opacity-70">{rowChange > 0 ? '+' : ''}{rowChange.toFixed(2)}%</span>
         </div>
         {/* Amount Column with Bar */}
         <div className="flex-1 relative h-full flex items-center justify-end pr-2">
            <div 
                className={`absolute top-1 bottom-1 right-0 ${barColor}`} 
                style={{ width: barWidth }}
            />
            <span className={`relative z-10 font-mono ${type === 'ask' ? 'text-gray-800 dark:text-gray-200' : 'text-gray-800 dark:text-gray-200'}`}>
                {order.amount.toFixed(3)}
            </span>
         </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-crypto-card min-h-0 border-r border-b border-crypto-border">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-crypto-border bg-gray-50 dark:bg-[#1C212E]">
        <h3 className="text-sm font-bold text-gray-700 dark:text-gray-200">일반호가</h3>
        <span className="text-xs text-gray-500">단위: KRW</span>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col relative">
          
         {/* Asks (Sell Orders) - Blue - Reverse Order (Highest at top, lowest near center) */}
         <div className="flex-1 flex flex-col-reverse justify-end overflow-hidden">
            {asks.slice(0, 10).map(order => renderRow(order, 'ask'))}
         </div>
         
         {/* Bids (Buy Orders) - Red */}
         <div className="flex-1 flex flex-col overflow-hidden">
            {bids.slice(0, 10).map(order => renderRow(order, 'bid'))}
         </div>

         {/* Center Current Price Overlay (Optional style, but typically Upbit just has the boundary) */}
         {/* <div className="absolute top-1/2 left-0 right-0 transform -translate-y-1/2 bg-white/5 backdrop-blur-[1px] border-y border-crypto-border py-1 pointer-events-none z-20 flex justify-center">
             <span className={`text-lg font-bold ${colorClass}`}>{currentPrice.toLocaleString()}</span>
         </div> */}
      </div>

      <div className="p-2 border-t border-crypto-border bg-gray-50 dark:bg-[#1C212E] flex justify-between items-center text-xs">
          <span className="text-gray-500">수량합계</span>
          <div className="flex flex-col items-end">
              <span className="text-crypto-down">{asks.reduce((acc, o)=>acc+o.amount, 0).toFixed(3)}</span>
              <span className="text-crypto-up">{bids.reduce((acc, o)=>acc+o.amount, 0).toFixed(3)}</span>
          </div>
      </div>
    </div>
  );
};

export default OrderBook;