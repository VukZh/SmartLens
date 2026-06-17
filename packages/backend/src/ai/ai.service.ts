import { Inject, Injectable } from '@nestjs/common';
import { DBService } from '../db/db.service';
import { NewsService } from './news.service';
import { GoogleGenAI } from '@google/genai';

import * as dotenv from 'dotenv';
import { calculateLiquidity, calculateVolatility } from '@smartlens/shared';
import Redis from 'ioredis';

dotenv.config();

@Injectable()
export class AiService {
  private aiClient: GoogleGenAI;

  constructor(
    private db: DBService,
    private news: NewsService,
    @Inject('REDIS_CLIENT') private readonly redis: Redis,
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
    const existsCoins = await this.db.coin.findMany();

    const cleanQuery = userQuery.toLowerCase();

    const benchmarkSymbols = ['btc', 'eth'];

    const escapeRegex = (string: string) =>
      string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const mentionedCoins = existsCoins.filter((coin) => {
      const symbol = escapeRegex(coin.symbol.toLowerCase());
      const name = escapeRegex(coin.name.toLowerCase());

      const symbolRegex = new RegExp(`\\b${symbol}\\b`, 'i');
      const nameRegex = new RegExp(`\\b${name}\\b`, 'i');

      const isMentioned =
        symbolRegex.test(cleanQuery) || nameRegex.test(cleanQuery);
      const isBenchmark = benchmarkSymbols.includes(symbol);

      return isMentioned || isBenchmark;
    });

    mentionedCoins.sort((a, b) => {
      const calcWeight = (coin: any) => {
        const index = benchmarkSymbols.indexOf(coin.symbol.toLowerCase());
        return index !== -1 ? index : 999;
      };
      return calcWeight(a) - calcWeight(b);
    });

    const newsContext = relevantNews
      .map((news) => `[${news.source}]: ${news.title}. ${news.content}`)
      .join('\n');

    const favoriteCoins = await this.db.favorite.findMany({
      where: {
        userId,
      },
      select: {
        coinId: true,
      },
    });

    const favoriteCoinIds = new Set(favoriteCoins.map((fav) => fav.coinId));

    const marketContext = mentionedCoins
      .map((coin) => {
        const vol = calculateVolatility(
          coin?.high24h,
          coin?.low24h,
          coin?.currentPrice,
        );
        const liq = calculateLiquidity(coin?.volume24h, coin?.marketCap);
        const isFav = favoriteCoinIds.has(coin.id) ? '[WATCHLIST]' : '';
        return `${isFav} ${coin.name} (${coin.symbol}): Price $${coin?.currentPrice}, 24h Change: ${coin?.priceChangePercentage24h}%, Volatility: ${vol.toFixed(1)}%, Liquidity Index: ${liq.toFixed(4)}`;
      })
      .join('\n');

    const macroKey = `global:macro`;
    let macroContext = '';

    try {
      const cachedMacro = await this.redis.get(macroKey);
      if (cachedMacro) {
        macroContext = cachedMacro;
        console.log('Using cached macro context')
      } else {
        const macro = await this.db.globalMacro.findUnique({
          where: {
            id: 'singleton',
          },
        });
        macroContext = macro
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
        await this.redis.set(macroKey, macroContext, 'EX', 300);
      }
    } catch (error) {
      console.error('Error fetching macro context from Redis:', error);
    }

    const calendarKey = `global:calendar`;
    let calendarContext = '';

    try {

      const cachedCalendar = await this.redis.get(calendarKey);
      if (cachedCalendar) {
        calendarContext = cachedCalendar;
        console.log('Using cached calendar context');
      } else {

        const now = new Date();
        const futureDate = new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);

        const events = await this.db.economicEvent.findMany({
          where: {
            date : {
              gte: now,
              lte: futureDate,
            },
          },
          orderBy: {
            date: 'asc',
          },
          take: 5,
        });
        calendarContext = events.length > 0 ? `UPCOMING HIGH-IMPACT ECONOMIC EVENTS:\n${events.map((event) => `- ${event.date.toISOString().split('T')[0]}: ${event.title} (USD). Forecast: ${event.forecast || 'N/A'}, Prev: ${event.previous || 'N/A'}`).join('\n')}` : 'No upcoming high-impact economic events.';
        await this.redis.set(calendarKey, calendarContext, 'EX', 600)
      }

    } catch (error) {
      console.error('Error fetching calendar context:', error);
    }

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
                    calendarContext,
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
    calendarContext: string,
  ) {
    const now = new Date().toISOString().split('T')[0];

    const year = new Date().getFullYear();

    return `
          You are a professional crypto analyst.
          Today's date: ${now}
   
          ${macroContext}
          
          ${calendarContext}
   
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
          6. Coins marked with [WATCHLIST] are specifically chosen by the user as their favorites. Provide extra depth and attention to these assets.
        `;
  }
}
