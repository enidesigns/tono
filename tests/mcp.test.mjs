// Tests the MCP with a real MCP client and a pretend AI, so nothing is spent. Run with: pnpm test
import assert from 'node:assert/strict';
import { beforeEach, mock, test } from 'node:test';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import writing from '../server/writing.js';

const ALL = Object.keys(writing.SHAPES);
const order = (more = {}) => ({ product: 'An invoice app', tone: 'warm', kinds: ['Button labels'], ...more });
const fill = shape => (typeof shape === 'string' ? 'words' : Object.fromEntries(Object.entries(shape).map(([key, inner]) => [key, fill(inner)])));

let asked = []; // every request that reached the pretend AI
let groq = null; // a different answer from the pretend AI, when a test needs one
let server;
let copies = 0;

mock.method(console, 'error', () => {});
globalThis.fetch = async (url, { headers, body }) => {
  assert.equal(String(url), 'https://api.groq.com/openai/v1/chat/completions');
  const request = JSON.parse(body);
  asked.push({ key: headers.Authorization, request });
  await new Promise(done => setTimeout(done, 20));
  if (groq) return groq();
  const kinds = Object.keys(request.response_format.json_schema.schema.properties.copy.properties);
  const copy = Object.fromEntries(kinds.map(kind => [kind, fill(writing.SHAPES[kind])]));
  return Response.json({ choices: [{ message: { content: JSON.stringify({ copy }) } }] });
};

async function connect(caller = '1.1.1.1') {
  const client = new Client({ name: 'test', version: '1' });
  await client.connect(new StreamableHTTPClientTransport(new URL('http://tono.test/api/mcp'), {
    fetch: (url, init) => {
      const headers = new Headers(init?.headers);
      headers.set('x-forwarded-for', caller);
      return server.fetch(new Request(url, { ...init, headers }));
    },
  }));
  return {
    list: () => client.listTools(),
    write: args => client.callTool({ name: 'write_copy', arguments: args }),
  };
}

beforeEach(async () => {
  asked = [];
  groq = null;
  process.env.GROQ_API_KEY = 'site-key';
  process.env.GROQ_MCP_API_KEY = 'mcp-key';
  mock.timers.reset();
  // A new server copy, with nothing counted or remembered.
  server = (await import(`../api/mcp.mjs?copy=${++copies}`)).default;
});

test('offers one tool and writes every kind in one request', async () => {
  const tono = await connect();
  const { tools } = await tono.list();
  assert.deepEqual(tools.map(tool => tool.name), ['write_copy']);
  const answer = await tono.write(order({ kinds: ALL }));
  assert.ok(!answer.isError);
  assert.deepEqual(Object.keys(answer.structuredContent.copy), ALL);
  assert.deepEqual(JSON.parse(answer.content[0].text), answer.structuredContent);
  assert.equal(asked.length, 1);
});

test('uses its own key and never the one for the website', async () => {
  const tono = await connect();
  await tono.write(order());
  assert.equal(asked[0].key, 'Bearer mcp-key');
  delete process.env.GROQ_MCP_API_KEY;
  assert.ok((await tono.write(order({ product: 'Another app' }))).isError);
  assert.equal(asked.length, 1);
});

test('passes on the tone and the extra details', async () => {
  await (await connect()).write(order({ tone: 'direct', area: 'checkout', screen: 'payment', reader: 'a new customer' }));
  const [system, user] = asked[0].request.messages;
  assert.match(system.content, /THE VOICE IS DIRECT/);
  assert.deepEqual(JSON.parse(user.content), { product: 'An invoice app', area: 'checkout', screen: 'payment', person: 'a new customer' });
});

test('gives the same order back without asking again, unless asked for fresh words', async () => {
  const tono = await connect();
  await Promise.all([tono.write(order({ kinds: ['Button labels', 'Modal copy'] })), tono.write(order({ kinds: ['Modal copy', 'Button labels'] }))]);
  assert.equal(asked.length, 1);
  await tono.write(order({ kinds: ['Button labels', 'Modal copy'], fresh: true }));
  assert.equal(asked.length, 2);
});

test('stops one caller at 20 a minute and lets others carry on', async () => {
  const one = await connect('1.1.1.1');
  const answers = await Promise.all(Array.from({ length: 23 }, (_, i) => one.write(order({ product: `App ${i}` }))));
  assert.equal(answers.filter(answer => answer.isError).length, 3);
  assert.match(answers.find(answer => answer.isError).content[0].text, /Wait a minute/);
  assert.ok(!(await (await connect('2.2.2.2')).write(order({ product: 'Other app' }))).isError);
  assert.equal(asked.length, 21);
});

test('stops everyone together at 30 a minute', async () => {
  const people = await Promise.all(Array.from({ length: 35 }, (_, i) => connect(`3.3.3.${i}`)));
  const answers = await Promise.all(people.map((person, i) => person.write(order({ product: `App ${i}` }))));
  assert.equal(answers.filter(answer => !answer.isError).length, 30);
  assert.equal(asked.length, 30);
});

test('starts again after a minute, and stops at 200 a day', async () => {
  const tono = await connect();
  let now = Date.now();
  mock.method(Date, 'now', () => now);
  let wrote = 0;
  for (let i = 0; i < 220; i++) {
    if (!(await tono.write(order({ product: `App ${i}` }))).isError) wrote++;
    now += 4_000;
  }
  assert.equal(wrote, 200);
  assert.match((await tono.write(order({ product: 'One more' }))).content[0].text, /today/);
  now += 24 * 60 * 60_000;
  assert.ok(!(await tono.write(order({ product: 'Next day' }))).isError);
  Date.now.mock.restore();
});

test('explains problems, hides the details and does not remember a failure', async () => {
  const tono = await connect();
  groq = () => Response.json({ error: { code: 'secret-detail' } }, { status: 429 });
  assert.match((await tono.write(order())).content[0].text, /busy/);
  groq = () => Response.json({ choices: [{ message: { content: '{"copy":{}}' } }] });
  const answer = await tono.write(order());
  assert.ok(answer.isError);
  assert.doesNotMatch(JSON.stringify(answer), /secret|gaps/);
  groq = null;
  assert.ok(!(await tono.write(order())).isError);
});

test('ends every sentence with one full stop and leaves titles and buttons alone', async () => {
  const say = async description => {
    groq = () => Response.json({ choices: [{ message: { content: JSON.stringify({ copy: { 'Error messages': { title: 'not saved', description, action: 'Try again' } } }) } }] });
    const answer = await (await connect()).write(order({ kinds: ['Error messages'], fresh: true }));
    return answer.structuredContent.copy['Error messages'];
  };
  assert.deepEqual(await say('check your spelling'), { title: 'Not saved', description: 'Check your spelling.', action: 'Try again' });
  assert.equal((await say('Check your spelling.')).description, 'Check your spelling.');
  assert.equal((await say('Is the name right?')).description, 'Is the name right?');
  assert.equal((await say('It says “Try again.”')).description, 'It says “Try again.”');
});

test('turns away orders that make no sense', async () => {
  const tono = await connect();
  for (const wrong of [{ product: '   ' }, { tone: 'angry' }, { kinds: [] }, { kinds: ['Poems'] }, { product: 'a'.repeat(201) }]) {
    const answer = await tono.write(order(wrong)).catch(error => ({ isError: true, error }));
    assert.ok(answer.isError, JSON.stringify(wrong).slice(0, 40));
  }
  assert.equal(asked.length, 0);
});

test('does not hold a request open for an app waiting for news of changes', async () => {
  const version = '2026-07-28';
  const ask = (method, params) => server.fetch(new Request('http://tono.test/api/mcp', {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json, text/event-stream', 'mcp-protocol-version': version, 'mcp-method': method },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method,
      params: {
        ...params,
        _meta: {
          'io.modelcontextprotocol/protocolVersion': version,
          'io.modelcontextprotocol/clientInfo': { name: 'test', version: '1' },
          'io.modelcontextprotocol/clientCapabilities': {},
        },
      },
    }),
  }));
  const about = await (await ask('server/discover')).json();
  assert.equal(about.result.capabilities.tools.listChanged, false);
  const listening = await ask('subscriptions/listen', { notifications: { toolsListChanged: true } });
  assert.equal(listening.status, 200);
  const ended = await Promise.race([listening.text().then(() => true), new Promise(done => setTimeout(done, 2000, false))]);
  assert.ok(ended, 'the request stayed open');
});
