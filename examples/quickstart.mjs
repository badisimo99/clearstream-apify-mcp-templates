/**
 * Clearstream Apify Actors — Node.js Quickstart.
 *
 * Install:
 *   npm install apify-client
 *
 * Usage:
 *   export APIFY_TOKEN="your_apify_token"
 *   node examples/quickstart.mjs
 */

import { ApifyClient } from 'apify-client';

const token = process.env.APIFY_TOKEN;
if (!token) {
  console.error('Set APIFY_TOKEN before running (https://console.apify.com/settings/integrations)');
  process.exit(1);
}

const client = new ApifyClient({ token });

// 1. Spy on competitor Google Search, Display & YouTube ads
const adsRun = await client.actor('clearstream/google-ads-transparency-api').call({
  queries: ['shopify.com'],
  region: 'US',
  format: 'ALL',
  maxCreatives: 10,
});
const { items: ads } = await client.dataset(adsRun.defaultDatasetId).listItems();
console.log(`Google Ads Transparency creatives fetched: ${ads.length}`);

// 2. Enrich LinkedIn company profiles without cookies
const companyRun = await client.actor('clearstream/linkedin-company-scraper-api').call({
  companies: ['stripe', 'openai'],
});
const { items: companies } = await client.dataset(companyRun.defaultDatasetId).listItems();
console.log(`LinkedIn companies enriched: ${companies.length}`);
