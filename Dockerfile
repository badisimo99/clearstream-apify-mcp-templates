FROM node:22-alpine

WORKDIR /app
COPY packages/clearstream-mcp ./packages/clearstream-mcp

USER node
ENTRYPOINT ["node", "/app/packages/clearstream-mcp/bin/clearstream-mcp.mjs"]
