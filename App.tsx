import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MarketOverview from './components/MarketOverview';
import ChartSection from './components/ChartSection';
import OrderBook from './components/OrderBook';
import TradeForm from './components/TradeForm';
import AiAnalyst from './components/AiAnalyst';
import { Coin, ChartDataPoint, Order, UserState } from './types';
import { INITIAL_COINS, INITIAL_USER_BALANCE } from './constants';
import { generateNextPrice, generateInitialChartData, generateOrderBook } from './services/marketService';

const App: React.FC = () => {
  // --- Global State ---
  const [coins, setCoins] = useState<Coin[]>(INITIAL_COINS);
  const [selectedCoinId, setSelectedCoinId] = useState<string>('bitcoin');
  
  // User Portfolio State
  const [userState, setUserState] = useState<UserState>({
      balance: INITIAL_USER_BALANCE * 1400, // Convert dummy USDT to KRW roughly
      assets: INITIAL_COINS.map(c => ({ symbol: c.symbol, amount: 0, averageBuyPrice: 0 }))
  });

  // Derived State for Selected Coin
  const selectedCoin = coins.find(c => c.id === selectedCoinId) || coins[0];
  // Convert price to roughly KRW for the demo visuals (simplification)
  const displayCoin = {
      ...selectedCoin,
      price: selectedCoin.price * 1400,
      high24h: selectedCoin.high24h * 1400,
      low24h: selectedCoin.low24h * 1400,
  };
  
  // --- Local Component State ---
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [orderBook, setOrderBook] = useState<{bids: Order[], asks: Order[]}>({ bids: [], asks: [] });
  const [prevClose, setPrevClose] = useState<number>(displayCoin.price * 0.98); // Mock prev close

  // Initialize Chart Data on Mount or Coin Change
  useEffect(() => {
    // Generate data in KRW scale
    const rawData = generateInitialChartData(selectedCoin.price);
    setChartData(rawData.map(d => ({ ...d, price: d.price * 1400 })));
    setPrevClose(displayCoin.price * (1 - (displayCoin.change24h / 100)));
  }, [selectedCoinId]);

  // --- Real-time Simulation Loop ---
  useEffect(() => {
    const interval = setInterval(() => {
        setCoins(prevCoins => prevCoins.map(coin => {
            const newPrice = generateNextPrice(coin.price, 0.001); // Volatility
            return {
                ...coin,
                price: newPrice,
                volume24h: coin.volume24h + Math.random() * 100,
                high24h: Math.max(coin.high24h, newPrice),
                low24h: Math.min(coin.low24h, newPrice)
            };
        }));
    }, 1000); 

    return () => clearInterval(interval);
  }, []);

  // --- Chart & Order Book Updates based on Selected Coin's Live Price ---
  useEffect(() => {
    const currentPriceKRW = selectedCoin.price * 1400;
    
    // Update Chart
    setChartData(prev => {
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const newPoint = { 
            time: timeStr, 
            price: currentPriceKRW, 
            volume: Math.floor(Math.random() * 500) 
        };
        // Keep last 100 points
        return [...prev.slice(-99), newPoint];
    });

    // Update Order Book with KRW prices
    const ob = generateOrderBook(selectedCoin.price); // Base logic uses raw price
    setOrderBook({
        bids: ob.bids.map(o => ({...o, price: Math.floor(o.price * 1400)})),
        asks: ob.asks.map(o => ({...o, price: Math.ceil(o.price * 1400)}))
    });

  }, [selectedCoin.price]);


  // --- Handlers ---
  const handleTrade = (type: 'buy' | 'sell', amount: number, price: number) => {
    const totalCost = amount * price;

    if (type === 'buy') {
        if (userState.balance >= totalCost) {
            setUserState(prev => {
                const assetIndex = prev.assets.findIndex(a => a.symbol === selectedCoin.symbol);
                const newAssets = [...prev.assets];
                
                if (assetIndex >= 0) {
                    const currentAsset = newAssets[assetIndex];
                    const totalVal = (currentAsset.amount * currentAsset.averageBuyPrice) + totalCost;
                    const newAmount = currentAsset.amount + amount;
                    newAssets[assetIndex] = {
                        ...currentAsset,
                        amount: newAmount,
                        averageBuyPrice: totalVal / newAmount
                    };
                } else {
                    newAssets.push({ symbol: selectedCoin.symbol, amount, averageBuyPrice: price });
                }

                return {
                    balance: prev.balance - totalCost,
                    assets: newAssets
                };
            });
            alert(`매수 체결 완료: ${amount} ${selectedCoin.symbol}`);
        } else {
            alert('주문가능 금액이 부족합니다.');
        }
    } else {
        const asset = userState.assets.find(a => a.symbol === selectedCoin.symbol);
        if (asset && asset.amount >= amount) {
             setUserState(prev => {
                const newAssets = prev.assets.map(a => 
                    a.symbol === selectedCoin.symbol 
                    ? { ...a, amount: a.amount - amount } 
                    : a
                );
                return {
                    balance: prev.balance + totalCost,
                    assets: newAssets
                };
             });
             alert(`매도 체결 완료: ${amount} ${selectedCoin.symbol}`);
        } else {
            alert('보유 자산이 부족합니다.');
        }
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#E9ECF1] dark:bg-crypto-bg text-crypto-text font-sans overflow-hidden">
      <Header userState={userState} />
      
      <main className="flex flex-1 overflow-hidden p-1 gap-1">
        {/* Main Content: Chart + (OrderBook | TradeForm) */}
        <div className="flex-1 flex flex-col gap-1 min-w-0">
            {/* Top: Chart */}
            <div className="flex-none h-[500px] shadow-sm">
                <ChartSection data={chartData} coin={displayCoin} />
            </div>
            
            {/* Bottom: Split View (OrderBook Left / TradeForm Right) */}
            <div className="flex-1 flex gap-1 min-h-0">
                <div className="flex-1 shadow-sm">
                    <OrderBook bids={orderBook.bids} asks={orderBook.asks} currentPrice={displayCoin.price} prevClose={prevClose} />
                </div>
                <div className="flex-1 flex flex-col gap-1">
                    <div className="flex-1 shadow-sm">
                         <TradeForm coin={displayCoin} userState={userState} onTrade={handleTrade} />
                    </div>
                </div>
            </div>
        </div>

        {/* Right Sidebar: Market List & AI Info */}
        <div className="w-[400px] flex flex-col gap-1 shadow-sm">
             <div className="flex-1 h-[60%]">
                <MarketOverview 
                    coins={coins.map(c => ({...c, price: c.price * 1400}))} // Display in KRW
                    selectedCoinId={selectedCoinId} 
                    onSelectCoin={setSelectedCoinId} 
                />
            </div>
            <div className="h-[40%] bg-white dark:bg-crypto-card overflow-y-auto">
                <AiAnalyst coin={displayCoin} />
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;