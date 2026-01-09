import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartDataPoint, Coin } from '../types';
import { Maximize2, Settings, List } from 'lucide-react';

interface ChartSectionProps {
  data: ChartDataPoint[];
  coin: Coin;
}

const ChartSection: React.FC<ChartSectionProps> = ({ data, coin }) => {
    
  // Upbit colors: Red for up, Blue for down
  const color = useMemo(() => {
    if (data.length < 2) return '#C84A31';
    const first = data[0].price;
    const last = data[data.length - 1].price;
    return last >= first ? '#C84A31' : '#1261C4'; // Red if up, Blue if down
  }, [data]);

  const isUp = coin.change24h > 0;
  const mainColor = isUp ? 'text-crypto-up' : 'text-crypto-down';

  return (
    <div className="flex flex-col h-full bg-white dark:bg-crypto-card border-b border-crypto-border relative">
      <div className="flex items-center justify-between px-4 py-3 border-b border-crypto-border bg-white dark:bg-crypto-card">
        <div className="flex items-center gap-4">
             <div className="flex flex-col">
                <div className="flex items-baseline gap-2">
                    <h2 className="text-xl font-bold text-gray-800 dark:text-white">{coin.name}</h2>
                    <span className="text-xs text-crypto-muted">{coin.symbol}/KRW</span>
                </div>
             </div>
             <div className={`flex flex-col items-end ${mainColor}`}>
                <span className="text-2xl font-bold font-mono tracking-tight">{coin.price.toLocaleString()}</span>
             </div>
             <div className={`flex flex-col text-xs font-medium ${mainColor}`}>
                <span>전일대비</span>
                <span>{coin.change24h > 0 ? '+' : ''}{coin.change24h.toFixed(2)}%</span>
             </div>
             
             <div className="hidden lg:flex gap-6 ml-4 border-l border-crypto-border pl-4">
                <div className="flex flex-col text-xs">
                    <div className="flex justify-between w-24 text-gray-500"><span>고가</span><span className="text-crypto-up font-mono text-right">{coin.high24h.toLocaleString()}</span></div>
                    <div className="flex justify-between w-24 text-gray-500"><span>저가</span><span className="text-crypto-down font-mono text-right">{coin.low24h.toLocaleString()}</span></div>
                </div>
                <div className="flex flex-col text-xs">
                     <div className="flex justify-between w-32 text-gray-500"><span>거래량(24H)</span><span className="text-gray-800 dark:text-gray-300 font-mono text-right">{Math.floor(coin.volume24h).toLocaleString()}</span></div>
                     <div className="flex justify-between w-32 text-gray-500"><span>거래대금(24H)</span><span className="text-gray-800 dark:text-gray-300 font-mono text-right">{Math.floor(coin.volume24h * coin.price / 1000000).toLocaleString()}백만</span></div>
                </div>
             </div>
        </div>
      </div>
      
      {/* Timeframe Toolbar */}
      <div className="flex items-center gap-1 px-2 py-1 border-b border-crypto-border bg-gray-50 dark:bg-[#12161f]">
          {['1분', '3분', '5분', '10분', '30분', '1시간', '4시간', '1일', '1주', '1월'].map(tf => (
               <button key={tf} className={`text-xs px-2 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700 ${tf === '1분' ? 'text-gray-900 dark:text-white font-bold' : 'text-gray-500'}`}>
                   {tf}
               </button>
           ))}
           <div className="flex-1"></div>
           <button className="p-1 text-gray-500 hover:text-gray-800 dark:hover:text-white"><Settings size={14}/></button>
      </div>

      <div className="flex-1 w-full relative group bg-white dark:bg-[#171d27]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 20, right: 60, left: 10, bottom: 5 }}>
              <defs>
                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={color} stopOpacity={0.1}/>
                  <stop offset="95%" stopColor={color} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#2B3139" vertical={false} opacity={0.2} />
              <XAxis 
                dataKey="time" 
                axisLine={true} 
                tickLine={false} 
                tick={{ fill: '#848E9C', fontSize: 11 }}
                minTickGap={50}
                stroke="#2B3139"
              />
              <YAxis 
                domain={['auto', 'auto']} 
                orientation="right" 
                tick={{ fill: '#C84A31', fontSize: 11 }} // Red axis labels typical for price
                axisLine={true}
                tickLine={false}
                tickFormatter={(val) => val.toLocaleString()}
                width={60}
                stroke="#2B3139"
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1E2329', border: 'none', borderRadius: '4px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5)' }}
                itemStyle={{ color: '#EAECEF' }}
                labelStyle={{ color: '#848E9C', marginBottom: '4px', fontSize: '12px' }}
                formatter={(value: number) => [value.toLocaleString(), 'Price']}
              />
              <Area 
                type="monotone" 
                dataKey="price" 
                stroke={color} 
                strokeWidth={1.5}
                fillOpacity={1} 
                fill="url(#colorPrice)" 
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartSection;