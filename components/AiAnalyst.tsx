import React, { useState, useEffect } from 'react';
import { Coin, MarketAnalysis } from '../types';
import { analyzeMarket } from '../services/geminiService';
import { Bot, RefreshCw, AlertTriangle, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface AiAnalystProps {
  coin: Coin;
}

const AiAnalyst: React.FC<AiAnalystProps> = ({ coin }) => {
  const [analysis, setAnalysis] = useState<MarketAnalysis | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAnalysis = async () => {
    setLoading(true);
    // Determine a simple "trend" string for the AI prompt based on current change
    const trend = coin.change24h > 2 ? "Strong Uptrend" : coin.change24h > 0 ? "Slight Uptrend" : coin.change24h > -2 ? "Slight Downtrend" : "Strong Downtrend";
    
    const result = await analyzeMarket(coin, trend);
    setAnalysis(result);
    setLoading(false);
  };

  useEffect(() => {
    fetchAnalysis();
  }, [coin.id]);

  const getSentimentIcon = (sentiment: string) => {
    switch(sentiment) {
        case 'Bullish': return <TrendingUp className="text-crypto-up" />;
        case 'Bearish': return <TrendingDown className="text-crypto-down" />;
        default: return <Minus className="text-crypto-muted" />;
    }
  };

  const getRiskColor = (risk: string) => {
      switch(risk) {
          case 'High': return 'text-red-500';
          case 'Medium': return 'text-yellow-500';
          case 'Low': return 'text-green-500';
          default: return 'text-gray-500';
      }
  };

  return (
    <div className="bg-crypto-card border-l border-t border-gray-800 p-4 flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-900/20">
                <Bot size={18} className="text-white" />
            </div>
            <h3 className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Gemini Market AI</h3>
        </div>
        <button 
            onClick={fetchAnalysis} 
            disabled={loading}
            className={`p-1.5 rounded-full hover:bg-white/10 text-crypto-muted transition-all ${loading ? 'animate-spin' : ''}`}
        >
            <RefreshCw size={16} />
        </button>
      </div>

      {loading ? (
          <div className="flex-1 flex flex-col items-center justify-center text-crypto-muted gap-2 min-h-[150px]">
              <div className="w-2 h-2 bg-indigo-500 rounded-full animate-ping"></div>
              <span className="text-xs">Analyzing market data...</span>
          </div>
      ) : analysis ? (
          <div className="flex flex-col gap-3 animate-fade-in">
              <div className="flex items-center justify-between bg-crypto-dark p-3 rounded-lg border border-gray-800">
                  <div className="flex flex-col">
                      <span className="text-[10px] text-crypto-muted uppercase tracking-wider">Sentiment</span>
                      <div className="flex items-center gap-2 font-bold text-sm text-white">
                          {getSentimentIcon(analysis.sentiment)}
                          {analysis.sentiment}
                      </div>
                  </div>
                  <div className="w-px h-8 bg-gray-700"></div>
                  <div className="flex flex-col items-end">
                      <span className="text-[10px] text-crypto-muted uppercase tracking-wider">Risk Level</span>
                      <div className={`flex items-center gap-1 font-bold text-sm ${getRiskColor(analysis.riskLevel)}`}>
                          <AlertTriangle size={14} />
                          {analysis.riskLevel}
                      </div>
                  </div>
              </div>
              
              <div className="bg-[#1E2026] p-3 rounded-lg border border-gray-800">
                  <p className="text-xs text-gray-300 leading-relaxed">
                      {analysis.summary}
                  </p>
                  <div className="mt-2 text-[10px] text-crypto-muted text-right">
                      Updated: {new Date(analysis.timestamp).toLocaleTimeString()}
                  </div>
              </div>
          </div>
      ) : (
          <div className="text-center text-xs text-crypto-muted">No analysis available.</div>
      )}
    </div>
  );
};

export default AiAnalyst;