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

  async analyzeQuery(userQuery: string) {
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

    const queryWords = userQuery.toLowerCase().split(/\s+/);

    const mentionedCoins = existsCoins.filter(
      (coin) =>
      {
        const symbol = coin.symbol.toLowerCase();
        const name = coin.name.toLowerCase();

        return queryWords.includes(symbol) || queryWords.includes(name);
      }
    );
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

    const result = await this.aiClient.models.generateContent({
      model: 'gemini-3.1-flash-lite',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: this.buildPrompt(userQuery, marketContext, newsContext),
            },
          ],
        },
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 1024,
      },
    });

    return result.text;
  }

  private buildPrompt(
    userQuery: string,
    marketContext: string,
    newsContext: string,
  ) {
    return `
      You are a professional crypto analyst.
      User Question: "${userQuery}"
      
      Market Data:
      ${marketContext || 'no specific market data available'}
      
      Recent News:
      ${newsContext || 'no relevant news available'}
      
      Based on the data above, provide a concise and expert analysis.
      If data is missing, reply based on your general knowledge but mention the lack of specific data.
    `;
  }
}
