// Tono's MCP: lets AI tools such as Claude and Cursor ask Tono for words while someone is building.
// The writing is in server/writing.js, shared with the website. The key and the limits here are the MCP's own.
import { createMcpHandler } from 'mcp-handler';
import { z } from 'zod';
import writing from '../server/writing.js';

const { SHAPES, TONES, readOrder, writeCopy } = writing;
const KINDS = Object.keys(SHAPES);
const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

// How much the MCP may write. Each server copy counts on its own, so the limits on the MCP's
// own Groq project are what hold when there is more than one copy.
// Everyone using Claude arrives from Anthropic's addresses and counts as one caller, so that limit is roomy.
export const LIMITS = { caller: 20, minute: 30, day: 200 };
const callers = new Map();
let written = [];

/** Counts one request. Returns what to tell the caller if there is no room for it. */
function refuse(caller, now = Date.now()) {
  written = written.filter(time => now - time < DAY);
  for (const [name, times] of callers) {
    if (now - times.at(-1) >= MINUTE) callers.delete(name);
  }
  const mine = (callers.get(caller) ?? []).filter(time => now - time < MINUTE);
  if (written.length >= LIMITS.day) return 'Tono has written all it can for today. Try again tomorrow, or use tonowrites.vercel.app.';
  if (mine.length >= LIMITS.caller || written.filter(time => now - time < MINUTE).length >= LIMITS.minute) {
    return 'Tono is busy. Wait a minute, then ask once for every kind of copy you need.';
  }
  callers.set(caller, [...mine, now]);
  written.push(now);
  return null;
}

// Words already written, so the same order comes back at once and costs nothing.
const KEEP = 10 * MINUTE;
const kept = new Map();

function remember(order, words) {
  if (kept.size >= 200) kept.delete(kept.keys().next().value);
  const entry = { words, until: Date.now() + KEEP };
  kept.set(order, entry);
  // A failed try is forgotten, so the next one starts fresh.
  words.catch(() => { if (kept.get(order) === entry) kept.delete(order); });
}

function recall(order) {
  const entry = kept.get(order);
  return entry && entry.until > Date.now() ? entry.words : null;
}

/** The shape of each kind of copy, so AI tools know exactly what comes back. */
const describe = shape =>
  typeof shape === 'string'
    ? z.string()
    : z.object(Object.fromEntries(Object.entries(shape).map(([key, inner]) => [key, describe(inner)])));

const problem = text => ({ isError: true, content: [{ type: 'text', text }] });

const PROBLEMS = {
  RATE_LIMIT: 'Tono is busy right now. Wait a minute, then try again.',
  SERVER_ERROR: 'Tono could not write that. Try again.',
};

const handler = createMcpHandler(
  server => {
    server.registerTool(
      'write_copy',
      {
        title: 'Write interface copy',
        description:
          'Writes the small text inside an app or website (errors, empty states, buttons, pop-ups and more) in one consistent tone. ' +
          'Ask for every kind you need in a single call: it is much faster than one call per kind, and the words match each other. ' +
          'Use the same product description and tone throughout a project.',
        inputSchema: z.object({
          product: z.string().trim().min(1).max(200).describe('What is being built, for example "An invoice app for freelancers"'),
          tone: z.enum(Object.keys(TONES)).describe('warm: friendly. professional: formal. direct: as few words as possible. detailed: explains fully.'),
          kinds: z.array(z.enum(KINDS)).min(1).max(KINDS.length).describe('Every kind of copy needed'),
          area: z.string().max(100).optional().describe('Which part of the product, for example "checkout"'),
          screen: z.string().max(100).optional().describe('Which screen, for example "payment details"'),
          reader: z.string().max(100).optional().describe('Who reads it, for example "a first-time customer"'),
          fresh: z.boolean().optional().describe('Set to true to get different words for something already written'),
        }),
        outputSchema: z.object({
          copy: z.object(Object.fromEntries(KINDS.map(kind => [kind, describe(SHAPES[kind]).optional()]))),
        }),
        annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
      },
      async ({ product, tone, kinds, area, screen, reader, fresh }, ctx) => {
        // Kept in one order, so asking for the same kinds in another order is still the same request.
        const order = readOrder({
          product,
          tone,
          types: KINDS.filter(kind => kinds.includes(kind)),
          context: { productArea: area, screenOrFlow: screen, whoIsUser: reader },
        });
        if (!order) return problem('Tell Tono what you are building, a tone and at least one kind of copy.');

        const name = JSON.stringify(order);
        let words = fresh ? null : recall(name);
        if (!words) {
          // Never uses the website's key, so a busy MCP does not use up the website's requests.
          const key = (process.env.GROQ_MCP_API_KEY || '').trim();
          if (!key) {
            console.error('[tono] GROQ_MCP_API_KEY is not set');
            return problem(PROBLEMS.SERVER_ERROR);
          }
          const caller = ctx.http?.req?.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
          const refusal = refuse(caller);
          if (refusal) return problem(refusal);
          words = writeCopy(order, key);
          remember(name, words);
        }
        try {
          const result = { copy: await words };
          return { content: [{ type: 'text', text: JSON.stringify(result) }], structuredContent: result };
        } catch (error) {
          return problem(PROBLEMS[error.code] ?? PROBLEMS.SERVER_ERROR);
        }
      },
    );
  },
  {
    serverInfo: { name: 'tono', version: '1.0.0' },
    // Tono's one tool never changes while it runs, so don't invite apps to wait for news of changes:
    // each one waiting held a request open until Vercel cut it off after five minutes.
    capabilities: { tools: { listChanged: false } },
  },
);

export default { fetch: handler };
