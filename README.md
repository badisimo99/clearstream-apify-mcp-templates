# Clearstream Apify MCP & n8n Templates (`@clearstream`)

[![Apify Profile](https://img.shields.io/badge/Apify-%40clearstream-00C2FF?style=for-the-badge)](https://apify.com/clearstream)
[![Architecture](https://img.shields.io/badge/Architecture-256MB%20Pure--HTTP-10B981?style=for-the-badge)](https://apify.com/clearstream)
[![MCP Ready](https://img.shields.io/badge/MCP-Claude%20%7C%20Cursor%20%7C%20Windsurf-8B5CF6?style=for-the-badge)](#claude-desktop--cursor-mcp-setup)
[![n8n Ready](https://img.shields.io/badge/n8n-4%20Plug--and--Play%20Workflows-EA4B71?style=for-the-badge)](#n8n-workflow-templates)

Drop-in **Model Context Protocol (MCP)** configs, **n8n automation workflows**, and **Python / Node.js / cURL** starters for the [`@clearstream`](https://apify.com/clearstream) suite of **10 ultra-fast, pure-HTTP (`256 MB` RAM), cookie-free, Pay-Per-Event Apify Actors**.

---

## Why `@clearstream` Pure-HTTP Actors?

| Feature | Typical Headless Browser Scrapers | `@clearstream` Pure-HTTP Actors |
| --- | --- | --- |
| **Memory & Cold Start** | `2–4 GB` RAM (`15–45s` Chromium boot) | **`256 MB` RAM (`1–5s` execution)** |
| **Account / Cookie Risk** | Requires session cookies or logins | **Zero login, zero cookies, zero API keys** |
| **Pricing Model** | `$5–$10 / 1,000` + heavy compute fees | **`$0.60–$5.00 / 1,000` Pay-Per-Event** (up to 40% Bronze–Gold discounts) |
| **Failure Billing** | Charges compute even on empty/blocked runs | **`$0` charged on failed, blocked, or empty items** |
| **AI / Agent Native** | Raw messy HTML | **Clean JSON, Markdown, SRT/VTT & overlapping RAG chunks** |

---

## The 10-Actor `@clearstream` Suite

### Live Now on Apify (`HTTP 200`, Ready to Run & MCP-Compatible)

| # | Actor | Use Case | Starting Price (`/ 1k`) | 1-Click Live Examples |
| --- | --- | --- | --- | --- |
| **1** | [**YouTube Transcript, Chapters & RAG Chunks (MCP-Ready)**](https://apify.com/clearstream/youtube-transcript-chapters-mcp) | AI RAG pipelines, podcast/playlist summaries, SRT/VTT/Markdown | `$5.00 → $3.50` | [Playlist → RAG Chunks](https://apify.com/clearstream/youtube-transcript-chapters-mcp/examples/youtube-playlist-transcript-ai-rag-chunk-extractor) · [Video → Markdown & SRT](https://apify.com/clearstream/youtube-transcript-chapters-mcp/examples/youtube-video-to-markdown-srt-subtitles-converter) |
| **2** | [**LinkedIn Jobs Real-Time API (No Login)**](https://apify.com/clearstream/linkedin-jobs-realtime-api) | Recruiting alerts, salary parsing, remote/hybrid job feeds | `$2.00 → $1.20` (`+$1` detail) | [Remote Software & AI Jobs](https://apify.com/clearstream/linkedin-jobs-realtime-api/examples/linkedin-remote-software-ai-engineer-jobs-scraper) · [Entry-Level & Data Science Jobs](https://apify.com/clearstream/linkedin-jobs-realtime-api/examples/linkedin-entry-level-data-science-jobs-scraper) |
| **3** | [**Google Ads Transparency Center API**](https://apify.com/clearstream/google-ads-transparency-api) | Competitor Search, Display & YouTube ad spy by domain/region | `$1.00 → $0.60` | [Competitor Google & YouTube Ad Spy](https://apify.com/clearstream/google-ads-transparency-api/examples/competitor-google-ads-youtube-video-ad-spy) |
| **4** | [**LinkedIn Company Profile Scraper API (No Login)**](https://apify.com/clearstream/linkedin-company-scraper-api) | B2B CRM enrichment: headcount, followers, industry, HQ, specialties | `$2.00 → $1.20` | [B2B Company Headcount & Enrichment](https://apify.com/clearstream/linkedin-company-scraper-api/examples/linkedin-b2b-company-enrichment-headcount-scraper) |
| **5** | [**YouTube Channel & Keyword Search API**](https://apify.com/clearstream/youtube-channel-search-api) | Full channel catalogs, keyword monitoring, views & exact durations | `$1.00 → $0.60` | [Full Channel Video Catalog Scraper](https://apify.com/clearstream/youtube-channel-search-api/examples/youtube-channel-full-video-catalog-keyword-scraper) |

### Wave 3 (Built & Verified — Public Store Release Dec 9, 2026)

| # | Actor | Use Case | Starting Price (`/ 1k`) |
| --- | --- | --- | --- |
| **6** | [**YouTube Comments & Nested Replies API**](https://apify.com/clearstream/youtube-comments-replies-api) | Sentiment analysis, audience research & nested reply trees | `$0.60 → $0.36` |
| **7** | [**Google Trends Real-Time API**](https://apify.com/clearstream/google-trends-realtime-api) | Time series, regional rankings, top/rising queries & daily RSS | `$2.00 → $1.20` |
| **8** | [**Website Contact, Tech Stack & Markdown API**](https://apify.com/clearstream/website-contact-tech-markdown-api) | Emails, phones, socials, JSON-LD, 30+ tech fingerprints & LLM Markdown | `$1.50 → $0.90` |
| **9** | [**Google News Real-Time & Real URL Decoder API**](https://apify.com/clearstream/google-news-realtime-api) | Date-sliced news past 100-item cap + decoded publisher URLs | `$1.00 → $0.60` (`+$1` decode) |
| **10** | [**LinkedIn Ad Library Scraper API**](https://apify.com/clearstream/linkedin-ad-library-api) | B2B ad copy, EU impressions, targeting parameters, payer & landing URLs | `$1.20 → $0.72` (`+$1` detail) |

---

## Claude Desktop / Cursor MCP Setup

Give **Claude Desktop**, **Cursor**, **Windsurf**, or any MCP client instant access to `@clearstream` data tools in 30 seconds via the official `@apify/actors-mcp-server`.

Copy [`mcp/claude_desktop_config.json`](./mcp/claude_desktop_config.json) (or [`mcp/cursor_mcp.json`](./mcp/cursor_mcp.json)) and replace `YOUR_APIFY_API_TOKEN` with your free Apify API token from [console.apify.com/settings/integrations](https://console.apify.com/settings/integrations):

```json
{
  "mcpServers": {
    "clearstream-apify": {
      "command": "npx",
      "args": [
        "-y",
        "@apify/actors-mcp-server",
        "--actors",
        "clearstream/youtube-transcript-chapters-mcp,clearstream/linkedin-jobs-realtime-api,clearstream/google-ads-transparency-api,clearstream/linkedin-company-scraper-api,clearstream/youtube-channel-search-api"
      ],
      "env": {
        "APIFY_TOKEN": "YOUR_APIFY_API_TOKEN"
      }
    }
  }
}
```

> **Tip:** Full 10-Actor config (including Wave 3) is also included in [`mcp/all_10_actors_mcp_config.json`](./mcp/all_10_actors_mcp_config.json).

---

## n8n Workflow Templates

Import any JSON file below into **n8n** (`Workflows → Import from File`), add your Apify token via **HTTP Header Auth** (`Authorization: Bearer YOUR_APIFY_API_TOKEN`), and click **Execute**:

| Workflow File | What It Automates |
| --- | --- |
| [`n8n/youtube_rag_workflow.json`](./n8n/youtube_rag_workflow.json) | Extract YouTube video/playlist transcripts, chapters, Markdown & overlapping RAG chunks |
| [`n8n/linkedin_jobs_alerts_workflow.json`](./n8n/linkedin_jobs_alerts_workflow.json) | Poll fresh remote LinkedIn AI/Software jobs every 6 hours with parsed salaries (no cookies) |
| [`n8n/competitor_ad_spy_workflow.json`](./n8n/competitor_ad_spy_workflow.json) | Weekly competitor ad creative tracking across Google Ads Transparency & LinkedIn Ad Library |
| [`n8n/website_lead_enrichment_workflow.json`](./n8n/website_lead_enrichment_workflow.json) | Crawl target company domains for verified emails, phones, socials, tech stack & LLM Markdown |

---

## Python, Node.js & cURL Quickstarts

### cURL (Zero Dependencies)

```bash
curl -sS -X POST \
  "https://api.apify.com/v2/acts/clearstream~youtube-transcript-chapters-mcp/run-sync-get-dataset-items" \
  -H "Authorization: Bearer $APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "urls": ["https://www.youtube.com/watch?v=aircAruvnKk"],
    "languages": ["en"],
    "includeChapters": true,
    "includeMarkdown": true,
    "includeRagChunks": true
  }'
```

### Python (`pip install apify-client`)

See [`examples/quickstart.py`](./examples/quickstart.py):

```python
import os
from apify_client import ApifyClient

client = ApifyClient(os.environ["APIFY_TOKEN"])

run = client.actor("clearstream/linkedin-jobs-realtime-api").call(run_input={
    "keywords": "AI Engineer",
    "location": "United States",
    "publishedAt": "r86400",
    "workplaceType": ["remote"],
    "maxResults": 25,
    "includeJobDescription": True,
})

jobs = list(client.dataset(run["defaultDatasetId"]).iterate_items())
print(f"Fetched {len(jobs)} real-time jobs")
```

### Node.js (`npm install apify-client`)

See [`examples/quickstart.mjs`](./examples/quickstart.mjs).

---

## License

Templates, MCP configurations, n8n workflows, and starter scripts in this repository are licensed under the [MIT License](./LICENSE).
