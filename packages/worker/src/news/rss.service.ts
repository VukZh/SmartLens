import { Injectable } from "@nestjs/common";
import Parser from "rss-parser";

@Injectable()
export class RssService {
  private parser = new Parser()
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
