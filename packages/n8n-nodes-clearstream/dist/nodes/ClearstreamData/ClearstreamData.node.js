'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.ClearstreamData = void 0;

const ACTOR_OPTIONS = [
  { name: 'YouTube Transcript, Chapters & RAG ($2.49/1k) [Live Now]', value: 'clearstream~youtube-transcript-chapters-mcp' },
  { name: 'LinkedIn Jobs Real-Time API ($1.20/1k, +$0.50 detail) [Live Now]', value: 'clearstream~linkedin-jobs-realtime-api' },
  { name: 'Google Ads Transparency API ($2.25/1k) [Live Now]', value: 'clearstream~google-ads-transparency-api' },
  { name: 'LinkedIn Company Profile Enricher ($2.90/1k) [Live Now]', value: 'clearstream~linkedin-company-scraper-api' },
  { name: 'YouTube Channel & Video Search ($0.99/1k) [Live Now]', value: 'clearstream~youtube-channel-search-api' },
  { name: 'YouTube Comments & Nested Replies ($1.49/1k) [Rolling Out Dec 9–11]', value: 'clearstream~youtube-comments-replies-api' },
  { name: 'Google Trends Real-Time API ($4.50/1k) [Rolling Out Dec 9–11]', value: 'clearstream~google-trends-realtime-api' },
  { name: 'Website Contacts, Tech & Markdown ($2.50/1k) [Rolling Out Dec 9–11]', value: 'clearstream~website-contact-tech-markdown-api' },
  { name: 'Google News & Real URL Decoder ($2.50/1k, +$1.00 decode) [Rolling Out Dec 9–11]', value: 'clearstream~google-news-realtime-api' },
  { name: 'LinkedIn Ad Library & EU Intel ($2.20/1k, +$0.80 detail) [Rolling Out Dec 9–11]', value: 'clearstream~linkedin-ad-library-api' },
  { name: 'Reddit Posts, Comments & Search ($1.39/1k) [Rolling Out Dec 9–11]', value: 'clearstream~reddit-posts-comments-search-api' },
  { name: 'YouTube Shorts & Viral Velocity ($2.90/1k) [Rolling Out Dec 9–11]', value: 'clearstream~youtube-shorts-viral-api' },
  { name: 'Amazon Products & Reviews ($3.90/1k) [Rolling Out Dec 9–11]', value: 'clearstream~amazon-reviews-products-api' },
  { name: 'Email Verifier MX/SPF/DMARC/SMTP ($0.69/1k) [Rolling Out Dec 9–11]', value: 'clearstream~email-verifier-smtp-mx-api' },
  { name: '6-in-1 ATS Tech Jobs Boards: Greenhouse/Lever/Ashby/Workable/SmartRecruiters/Remotive ($3.50/1k) [Rolling Out Dec 9–11]', value: 'clearstream~ats-tech-jobs-boards-api' },
  { name: 'App Store & Google Play Reviews ($0.09/1k) [Rolling Out Dec 9–11]', value: 'clearstream~appstore-googleplay-reviews-api' },
  { name: 'Technical SEO & AI-Search Audit ($4.90/1k) [Rolling Out Dec 9–11]', value: 'clearstream~seo-technical-audit-ai-api' },
  { name: 'Sitemap & LLM Markdown RAG Crawler ($2.90/1k) [Rolling Out Dec 9–11]', value: 'clearstream~sitemap-llms-markdown-crawler-api' },
  { name: 'SEC EDGAR Filings, XBRL & RAG ($2.25/1k) [Rolling Out Dec 9–11]', value: 'clearstream~sec-edgar-filings-rag-api' },
  { name: 'Shopify Store Products & Apps Intel ($0.79/1k) [Rolling Out Dec 9–11]', value: 'clearstream~shopify-store-products-intel-api' },
];

class ClearstreamData {
  constructor() {
    this.description = {
      displayName: 'Clearstream Data APIs (Apify)',
      name: 'clearstreamData',
      icon: 'fa:bolt',
      group: ['transform'],
      version: 1,
      subtitle: '={{$parameter["actor"]}}',
      description: 'Run any of the 20 Clearstream pure-HTTP (256 MB, cookie-free, $0.09–$4.90/1k) Apify Actors synchronously.',
      defaults: { name: 'Clearstream Data API' },
      inputs: ['main'],
      outputs: ['main'],
      credentials: [{ name: 'clearstreamApifyApi', required: true }],
      requestDefaults: {
        baseURL: 'https://api.apify.com/v2',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      },
      properties: [
        {
          displayName: 'Clearstream Actor',
          name: 'actor',
          type: 'options',
          noDataExpression: false,
          options: ACTOR_OPTIONS,
          default: 'clearstream~youtube-transcript-chapters-mcp',
          required: true,
        },
        {
          displayName: 'Input JSON',
          name: 'inputJson',
          type: 'json',
          default: '{}',
          required: true,
          description: 'JSON input matching the selected Clearstream Actor input schema.',
          routing: {
            request: {
              method: 'POST',
              url: '=/acts/{{$parameter["actor"]}}/run-sync-get-dataset-items?clean=true&timeout=120',
              body: '={{ typeof $value === "string" ? JSON.parse($value) : $value }}',
            },
          },
        },
      ],
    };
  }
}
exports.ClearstreamData = ClearstreamData;
