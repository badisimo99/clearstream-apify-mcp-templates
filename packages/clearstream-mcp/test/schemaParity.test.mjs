import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { CLEARSTREAM_TOOLS } from '../src/catalog.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, '..');
const templatesRoot = path.resolve(pkgRoot, '../..');
const factoryActorsDir = path.resolve(templatesRoot, '../apify-actor-factory/actors');

test('Official MCP Registry server.json & package.json mcpName compliance', () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'package.json'), 'utf8'));
  const srv = JSON.parse(fs.readFileSync(path.join(pkgRoot, 'server.json'), 'utf8'));

  assert.equal(pkg.mcpName, srv.name, 'package.json mcpName must exactly match server.json name');
  assert.ok(srv.description.length > 0 && srv.description.length <= 100, `server.json description must be <= 100 chars (got ${srv.description.length})`);
  assert.equal(srv.version, pkg.version);
  assert.equal(srv.packages[0].identifier, pkg.name);
});

test('All 20 catalog.mjs tool properties and enum defaults match real Actor input_schema.json', () => {
  if (!fs.existsSync(factoryActorsDir)) return;

  for (const tool of CLEARSTREAM_TOOLS) {
    const slug = tool.actorSlug.split('/')[1];
    const schemaPath = path.join(factoryActorsDir, slug, '.actor', 'input_schema.json');
    assert.ok(fs.existsSync(schemaPath), `Missing real input_schema.json for ${slug}`);
    const realSchema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
    const realProps = realSchema.properties ?? {};

    for (const [propName, propDef] of Object.entries(tool.inputSchema.properties ?? {})) {
      assert.ok(propName in realProps, `Tool ${tool.toolName} uses unknown property "${propName}" not in ${slug}/input_schema.json`);
      const realDef = realProps[propName];
      if (propDef.default !== undefined && Array.isArray(realDef.enum)) {
        assert.ok(
          realDef.enum.includes(propDef.default),
          `Tool ${tool.toolName}.${propName} default "${propDef.default}" not in real enum [${realDef.enum.join(', ')}]`,
        );
      }
    }
  }
});

test('All n8n workflow JSON files reference valid clearstream slugs and input_schema keys', () => {
  if (!fs.existsSync(factoryActorsDir)) return;
  const n8nDir = path.join(templatesRoot, 'n8n');
  const files = fs.readdirSync(n8nDir).filter((f) => f.endsWith('.json'));
  assert.ok(files.length >= 8);

  for (const file of files) {
    const wf = JSON.parse(fs.readFileSync(path.join(n8nDir, file), 'utf8'));
    for (const node of wf.nodes ?? []) {
      const url = node?.parameters?.url;
      if (typeof url !== 'string') continue;
      const m = /clearstream~([a-z0-9-]+)/.exec(url);
      if (!m) continue;
      const slug = m[1];
      const schemaPath = path.join(factoryActorsDir, slug, '.actor', 'input_schema.json');
      assert.ok(fs.existsSync(schemaPath), `n8n workflow ${file} references unknown actor ${slug}`);
      const realProps = JSON.parse(fs.readFileSync(schemaPath, 'utf8')).properties ?? {};
      const bodyStr = node?.parameters?.jsonBody;
      if (typeof bodyStr === 'string' && !bodyStr.startsWith('={{') && (bodyStr.startsWith('={') || bodyStr.startsWith('{'))) {
        const parsed = JSON.parse(bodyStr.startsWith('=') ? bodyStr.slice(1) : bodyStr);
        for (const key of Object.keys(parsed)) {
          assert.ok(key in realProps, `n8n workflow ${file} uses unknown input key "${key}" for ${slug}`);
        }
      }
    }
  }
});
