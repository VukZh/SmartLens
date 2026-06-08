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

    while (attempts < maxAttempts) {
      try {

        const result = await this.aiClient.models.generateContent({
          model: 'gemini-3.1-flash-lite',
          contents: [ ...chatContext,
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

        const aiResponse = result.text || 'Sorry, I couldn\'t generate a response.';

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
