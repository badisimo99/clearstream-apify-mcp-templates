'use strict';
Object.defineProperty(exports, '__esModule', { value: true });
exports.ClearstreamData = void 0;

const ACTOR_OPTIONS = [
  { name: 'YouTube Transcript, Chapters & RAG ($1.90/1k)', value: 'clearstream~youtube-transcript-chapters-mcp' },
  { name: 'LinkedIn Jobs Real-Time API ($0.50/1k)', value: 'clearstream~linkedin-jobs-realtime-api' },
  { name: 'Google Ads Transparency API ($0.60/1k)', value: 'clearstream~google-ads-transparency-api' },
  { name: 'LinkedIn Company Profile Enricher ($0.90/1k)', value: 'clearstream~linkedin-company-scraper-api' },
  { name: 'YouTube Channel & Video Search ($0.50/1k)', value: 'clearstream~youtube-channel-search-api' },
  { name: 'YouTube Comments & Nested Replies ($0.30/1k)', value: 'clearstream~youtube-comments-replies-api' },
  { name: 'Google Trends Real-Time API ($0.80/1k)', value: 'clearstream~google-trends-realtime-api' },
  { name: 'Website Contacts, Tech & Markdown ($0.75/1k)', value: 'clearstream~website-contact-tech-markdown-api' },
  { name: 'Google News & Real URL Decoder ($0.60/1k)', value: 'clearstream~google-news-realtime-api' },
  { name: 'LinkedIn Ad Library & EU Intel ($0.75/1k)', value: 'clearstream~linkedin-ad-library-api' },
  { name: 'Reddit Posts, Comments & Search ($0.40/1k)', value: 'clearstream~reddit-posts-comments-search-api' },
  { name: 'YouTube Shorts & Viral Velocity ($0.50/1k)', value: 'clearstream~youtube-shorts-viral-api' },
  { name: 'Amazon Products & Reviews ($0.25/1k)', value: 'clearstream~amazon-reviews-products-api' },
  { name: 'Email Verifier MX/SPF/DMARC/SMTP ($0.35/1k)', value: 'clearstream~email-verifier-smtp-mx-api' },
  { name: 'Greenhouse/Lever/Ashby ATS Jobs ($0.30/1k)', value: 'clearstream~ats-tech-jobs-boards-api' },
  { name: 'App Store & Google Play Reviews ($0.09/1k)', value: 'clearstream~appstore-googleplay-reviews-api' },
  { name: 'Technical SEO & AI-Search Audit ($0.80/1k)', value: 'clearstream~seo-technical-audit-ai-api' },
  { name: 'Sitemap & LLM Markdown RAG Crawler ($0.50/1k)', value: 'clearstream~sitemap-llms-markdown-crawler-api' },
  { name: 'SEC EDGAR Filings, XBRL & RAG ($0.60/1k)', value: 'clearstream~sec-edgar-filings-rag-api' },
  { name: 'Shopify Store Products & Apps Intel ($0.40/1k)', value: 'clearstream~shopify-store-products-intel-api' },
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
      description: 'Run any of the 20 Clearstream pure-HTTP (256 MB, cookie-free) Apify Actors synchronously.',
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
