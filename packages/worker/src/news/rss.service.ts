import { Injectable } from "@nestjs/common";
import Parser from "rss-parser";

@Injectable()
export class RssService {
  private parser = new Parser({
    timeout: 15000,
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
      'Accept': 'application/rss+xml, application/xml, text/xml; q=0.9, */*; q=0.8',
    }
  })
  async fetchFeed(url: string) {
    try {
      console.log(`🔍 RSS: Requesting ${url}...`)
      const feed = await this.parser.parseURL(url)
      console.log(`🔍 RSS: Found ${feed.items?.length || 0} items from ${feed.title}`);
      return feed.items.map((item) =>({
        title: item.title,
        content: item.contentSnippet || item.content,
        url: item.link,
        publishedAt: new Date(item.pubDate || Date.now()),
        source: feed.title || 'unknown source'
      }))
    } catch (err: any) {
      console.error(`Failed to fetch RSS from ${url}: `, err?.message ?? err)
      return []
    }
  }
}
