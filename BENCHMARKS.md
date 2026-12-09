# Clearstream `@clearstream` — Live 20-Actor Speed, Memory & Price Benchmarks

> **Measured Live:** `2026-12-09T02:50:48Z` via `npm run canary:all` (`20/20` live internet canaries PASS, `0` failures, `234/234` unit tests PASS, `100/100` Apify Actor Spec v1 + Standby OpenAPI schemas PASS).
> **Competitor Data:** Verified live against `https://api.apify.com/v2/store` on `2026-12-09T02:49:41Z`.

| # | `@clearstream` Actor (`256 MB` Pure-HTTP + Standby `/mcp`) | Live Canary Time | Our PPE (`/1k`) | Nearest Apify Store Rival | Rival Max PPE (`/1k`) | Price Edge |
| --- | --- | ---: | ---: | --- | ---: | :---: |
| 1 | `google-ads-transparency-api` | `773 ms` (`3/3`) | `$0.60` | `scrapesage/google-ads-transparency-scraper` | `$3.00` | **`5.0×` cheaper** |
| 2 | `website-contact-tech-markdown-api` | `1,216 ms` (`2/2`) | `$0.75` | `vdrmota/contact-info-scraper` (`4.23★`) | `$100.00` | **`133×` cheaper** |
| 3 | `youtube-transcript-chapters-mcp` | `1,354 ms` (`5/5`) | `$1.90` | `johnvc/YoutubeTranscripts` (`8,251` u30) | `$3.00` | **`1.6×` cheaper** |
| 4 | `shopify-store-products-intel-api` | `1,720 ms` (`2/2`) | `$0.40` | `autofacts/shopify` (`4.20★`) | `$1.00` | **`2.5×` cheaper** |
| 5 | `seo-technical-audit-ai-api` | `1,901 ms` (`2/2`) | `$0.80` | `smart-digital/complete-seo-audit-tool` | `$40.00` | **`50×` cheaper** |
| 6 | `sitemap-llms-markdown-crawler-api` | `1,951 ms` (`5 pgs`) | `$0.50` | `parseforge/website-content-crawler` | `$25.00` | **`50×` cheaper** |
| 7 | `email-verifier-smtp-mx-api` | `2,156 ms` (`7 emails`) | `$0.35` | `bounceverify/bounceverify-email-verifier` | `$0.89` | **`2.5×` cheaper + MCP** |
| 8 | `youtube-channel-search-api` | `2,204 ms` (`2/2`) | `$0.50` | `streamers/youtube-channel-scraper` | `$1.30` | **`2.6×` cheaper** |
| 9 | `youtube-shorts-viral-api` | `2,609 ms` (`4/4`) | `$0.50` | `streamers/youtube-shorts-scraper` (`4.35★`) | `$4.00` | **`8.0×` cheaper** |
| 10 | `linkedin-jobs-realtime-api` | `2,652 ms` (live) | `$0.50` | `curious_coder/linkedin-jobs-scraper` (`11.8k` u30) | `$2.00` | **`4.0×` cheaper** |
| 11 | `appstore-googleplay-reviews-api` | `2,878 ms` (`4/4`) | `$0.09` | `thewolves/google-play-reviews-scraper` (`3.97★`) | `$0.10` | **Cheaper + iOS+Android** |
| 12 | `youtube-comments-replies-api` | `2,938 ms` (`2/2`) | `$0.30` | `streamers/youtube-comments-scraper` | `$2.00` | **`6.7×` cheaper** |
| 13 | `sec-edgar-filings-rag-api` | `3,340 ms` (`3/3`) | `$0.60` | `yck69/sec-edgar-filings` | `$3.00` | **`5.0×` cheaper + XBRL** |
| 14 | `google-news-realtime-api` | `3,382 ms` (`2/2`) | `$0.60` | `lhotanova/google-news-scraper` (`4.39★`) | `$5.00` | **`8.3×` cheaper** |
| 15 | `linkedin-ad-library-api` | `4,670 ms` (`2/2`) | `$0.75` | `silva95gustavo/linkedin-ad-library-scraper` | `$4.00` | **`5.3×` cheaper** |
| 16 | `linkedin-company-scraper-api` | `4,748 ms` (`3/3`) | `$0.90` | `harvestapi/linkedin-company` (`8,053` u30) | `$4.00` | **`4.4×` cheaper** |
| 17 | `google-trends-realtime-api` | `5,945 ms` (`2/2`) | `$0.80` | `apify/google-trends-scraper` (`4.21★`) | `$6.00` | **`7.5×` cheaper** |
| 18 | `amazon-reviews-products-api` | `9,250 ms` (`3/3`) | `$0.25` | `junglee/amazon-reviews-scraper` (`2.70★`) | `$6.00` | **`24×` cheaper** |
| 19 | `ats-tech-jobs-boards-api` | `18,101 ms` (`6/6`) | `$0.30` | `openclawai/job-board-scraper` (`1,564` u30) | `$5.00` | **`16.7×` cheaper** |
| 20 | `reddit-posts-comments-search-api` | `31,753 ms` (`2/2`) | `$0.40` | `trudax/reddit-scraper-lite` (`6,783` u30) | `$1.80` | **`4.5×` cheaper** |

- **256 MB Pure-HTTP Architecture:** Every Actor runs in `256 MB` RAM with zero headless browser boot overhead and zero login/cookie requirements.
- **Zero-Failure Billing Guarantee:** Every Actor atomically charges ONLY on verified extracted items (`$0` billed on CAPTCHA, 404, empty, or blocked responses).
- **MCP + Standby Native:** All `20/20` Actors expose `usesStandbyMode: true` (`POST /run`), native Streamable-HTTP MCP (`POST /mcp`), and OpenAPI 3.1 (`GET /openapi.json`).
