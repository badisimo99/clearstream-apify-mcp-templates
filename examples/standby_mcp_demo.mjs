#!/usr/bin/env node
/**
 * Clearstream Apify — Sub-Second Standby REST + Native Streamable-HTTP MCP Example
 * Usage: APIFY_TOKEN=apify_api_... node examples/standby_mcp_demo.mjs
 */
const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) {
  console.error('Set APIFY_TOKEN first (free $5/mo at https://console.apify.com/settings/integrations)');
  process.exit(1);
}

// 1. Sub-second Standby REST call (no cold start)
const standbyRes = await fetch('https://clearstream--youtube-transcript-chapters-mcp.apify.actor/run', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TOKEN}`,
  },
  body: JSON.stringify({
    urls: ['https://www.youtube.com/watch?v=dQw4w9WgXcQ'],
    includeMarkdown: true,
    includeRagChunks: true,
  }),
});
console.log('Standby REST status:', standbyRes.status, await standbyRes.json());

// 2. Native Streamable-HTTP MCP JSON-RPC 2.0 call (POST /mcp)
const mcpRes = await fetch('https://clearstream--youtube-transcript-chapters-mcp.apify.actor/mcp', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${TOKEN}`,
  },
  body: JSON.stringify({
    jsonrpc: '2.0',
    id: 1,
    method: 'tools/list',
  }),
});
console.log('Native MCP tools/list:', mcpRes.status, await mcpRes.json());
