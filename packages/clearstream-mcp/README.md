# `clearstream-mcp`

Universal Model Context Protocol (MCP) server exposing all **20 `@clearstream` pure-HTTP (`256 MB` RAM, zero-login, Standby-ready) Apify Data APIs** to **Claude Desktop, Cursor, Windsurf, Cline, Antigravity, and any MCP client**.

## 30-Second Setup

1. Get a free Apify API token (`$5/mo` free usage included) at [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations).
2. Add to your Claude Desktop (`claude_desktop_config.json`) or Cursor (`.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "clearstream": {
      "command": "npx",
      "args": ["-y", "clearstream-mcp"],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

## Included 20 Pure-HTTP Data APIs (`$0.09–$1.90 / 1k`, `$0` on Failed/Empty)

- **AI & RAG:** YouTube Transcripts + Chapters + RAG (`$1.90/1k`), Website Sitemap & LLM Markdown Crawler (`$0.50/1k`), SEC EDGAR 10-K/10-Q/XBRL RAG (`$0.60/1k`)
- **B2B Lead Gen & Recruiting:** LinkedIn Jobs (`$0.50/1k`), LinkedIn Company Profiles (`$0.90/1k`), Greenhouse/Lever/Ashby ATS Jobs (`$0.30/1k`), Website Contact/Tech/Markdown (`$0.75/1k`), Email MX/SPF/DMARC/SMTP Verifier (`$0.35/1k`)
- **Social, Video & Reviews:** Reddit Posts & Comments (`$0.40/1k`), YouTube Shorts Viral Velocity (`$0.50/1k`), YouTube Channel/Search (`$0.50/1k`), YouTube Comments & Replies (`$0.30/1k`), Apple App Store & Google Play Reviews (`$0.09/1k`)
- **Ad Spy, SEO & E-Commerce:** Google Ads Transparency (`$0.60/1k`), LinkedIn Ad Library EU (`$0.75/1k`), Google Trends (`$0.80/1k`), Google News + Real URL Decoder (`$0.60/1k`), Technical SEO & AI-Search Audit (`$0.80/1k`), Amazon Products & Reviews (`$0.25/1k`), Shopify Store Products & Apps Intel (`$0.40/1k`)

Storefront: https://apify.com/clearstream
