import { GoogleGenAI, Type } from "@google/genai";
import { Coin, MarketAnalysis } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeMarket = async (coin: Coin, recentTrend: string): Promise<MarketAnalysis> => {
  try {
    const prompt = `
      You are a senior cryptocurrency market analyst. 
      Analyze the current status of ${coin.name} (${coin.symbol}).
      
      Current Data:
      - Price: $${coin.price}
      - 24h Change: ${coin.change24h}%
      - 24h High: $${coin.high24h}
      - 24h Low: $${coin.low24h}
      - Recent simulated trend (1hr): ${recentTrend}
      
      Provide a structured JSON response with a brief summary (max 150 chars), sentiment (Bullish/Bearish/Neutral), and risk level.
      Keep it professional but concise.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            sentiment: { type: Type.STRING, enum: ['Bullish', 'Bearish', 'Neutral'] },
            summary: { type: Type.STRING },
            riskLevel: { type: Type.STRING, enum: ['High', 'Medium', 'Low'] }
          },
          required: ['sentiment', 'summary', 'riskLevel']
        }
      }
    });

    const jsonText = response.text || "{}";
    const data = JSON.parse(jsonText);

    return {
      sentiment: data.sentiment || 'Neutral',
      summary: data.summary || 'Analysis currently unavailable.',
      riskLevel: data.riskLevel || 'Medium',
      timestamp: Date.now()
    };

  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return {
      sentiment: 'Neutral',
      summary: 'AI Analysis currently unavailable due to network issues.',
      riskLevel: 'Medium',
      timestamp: Date.now()
    };
  }
};
