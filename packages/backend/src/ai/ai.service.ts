import { Injectable } from '@nestjs/common';
import { DBService } from '../db/db.service';
import { NewsService } from './news.service';
import { GoogleGenAI } from '@google/genai';

import * as dotenv from 'dotenv';
import { calculateLiquidity, calculateVolatility } from '@smartlens/shared';

dotenv.config();

@Injectable()
export class AiService {
  private aiClient: GoogleGenAI;

  constructor(
    private db: DBService,
    private news: NewsService,
  ) {
    this.aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || '',
    });
  }

  async analyzeQuery(userQuery: string, userId: string, coinId: string) {
    let attempts = 0;
    const maxAttempts = 3;

    await this.db.chatMessage.create({
      data: {
        userId,
        coinId,
        role: 'user',
        content: userQuery,
      },
    });

    const history = await this.db.chatMessage.findMany({
      where: {
        userId,
        coinId,
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip: 1,
      take: 9,
    });

    history.reverse();

    const chatContext = history.map((message) => ({
      role: message.role === 'user' ? 'user' : 'model',
      parts: [
        {
          text: message.content,
        },
      ],
    }));

    const relevantNews = (await this.news.getSemanticContext(
      userQuery,
    )) as any[];
    const existsCoins = await this.db.coin.findMany({
      include: {
        marketDatas: {
          orderBy: {
            timestamp: 'desc',
          },
          take: 1,
        },
      },
    });

    const cleanQuery = userQuery.toLowerCase().replace(/[.,!?]/g, '');

    const queryWords = cleanQuery.toLowerCase().split(/\s+/);

    const benchmarkSymbols = ['btc', 'eth'];

    const mentionedCoins = existsCoins.filter((coin) => {
      const symbol = coin.symbol.toLowerCase();
      const name = coin.name.toLowerCase();

      const isMentioned =
        queryWords.includes(symbol) || queryWords.includes(name);
      const isBenchmark = benchmarkSymbols.includes(symbol);

      return isMentioned || isBenchmark;
    });

    mentionedCoins.sort((a, b) => {
      if (
        benchmarkSymbols.indexOf(a.symbol.toLowerCase()) >
        benchmarkSymbols.indexOf(b.symbol.toLowerCase())
      )
        return 1;
      return -1;
    });

    const newsContext = relevantNews
      .map((news) => `[${news.source}]: ${news.title}. ${news.content}`)
      .join('\n');
    const marketContext = mentionedCoins
      .map((coin) => {
        const md = coin.marketDatas[0];
        const vol = calculateVolatility(md?.high24h, md?.low24h, md?.price);
        const liq = calculateLiquidity(md?.volume24h, md?.marketCap);
        return `${coin.name} (${coin.symbol}): Price $${md?.price}, 24h Change: ${md?.priceChangePercentage24h}%, Volatility: ${vol.toFixed(1)}%, Liquidity Index: ${liq.toFixed(4)}`;
      })
      .join('\n');
    const macro = await this.db.globalMacro.findUnique({
      where: {
        id: 'singleton',
      },
    });
    const macroContext = macro
      ? `
      GLOBAL MARKET CONTEXT (Macro):
      - Fear & Greed Index: ${macro.fearAndGreedIndex}/100
      - S&P 500: ${macro.sp500}
      - Nasdaq 100: ${macro.nasdaq}
      - Russell 2000: ${macro.russell}
      - US Dollar Index (DXY): ${macro.dxy}
      - Gold: $${macro.gold}
      - Oil (WTI): $${macro.oil}
    `
      : 'Global macro data is currently unavailable.';

    while (attempts < maxAttempts) {
      try {
        const result = await this.aiClient.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: [
            ...chatContext,
            {
              role: 'user',
              parts: [
                {
                  text: this.buildPrompt(
                    userQuery,
                    marketContext,
                    newsContext,
                    macroContext,
                  ),
                },
              ],
            },
          ],
          config: {
            temperature: 0.7,
            maxOutputTokens: 1536,
          },
        });

        const aiResponse =
          result.text || "Sorry, I couldn't generate a response.";

        await this.db.chatMessage.create({
          data: {
            userId,
            coinId,
            role: 'assistant',
            content: aiResponse,
          },
        });

        return result.text;
      } catch (error: any) {
        attempts++;
        if (error.status === 503 && attempts < maxAttempts) {
          await new Promise((resolve) => setTimeout(resolve, 2000));
          continue;
        }
        throw error;
      }
    }
  }

  private buildPrompt(
    userQuery: string,
    marketContext: string,
    newsContext: string,
    macroContext: string,
  ) {
    const now = new Date().toISOString().split('T')[0];

    const year = new Date().getFullYear();

    return `
          You are a professional crypto analyst.
          Today's date: ${now}
   
          ${macroContext}
   
          MARKET DATA (Current values):
          ${marketContext}
   
          NEWS:
          ${newsContext || 'No specific news provided.'}
   
          USER QUESTION: "${userQuery}"
   
          STRICT RULES:
          1. CRITICAL: NEVER invent or hallucinate prices. Use ONLY the prices provided in "MARKET DATA" or "GLOBAL MARKET CONTEXT".
          2. If you see BTC in "MARKET DATA", that is its ONLY true price for ${now}. Do not use any other numbers.
          3. If a coin the user asks about is NOT in the data, explicitly say "I don't have current data for [Coin]".
          4. Your goal is to explain WHY the provided numbers are what they are, using the provided news and macro context.
          5. Your internal knowledge ends in ${year - 1}. The world has changed. Trust the ${year} data provided above.
        `;
  }
}
