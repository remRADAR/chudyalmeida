/**
 * Chudy Almeida portfolio Worker.
 *
 * Serves the built SPA from static assets and provides the /api/ai
 * endpoint previously handled by the Pages Function functions/api/ai.js.
 * Static asset requests are served directly by the assets layer;
 * everything else (API routes, deep links without a matching file)
 * reaches this fetch handler.
 */
const MODEL = '@cf/meta/llama-3.1-8b-instruct-fp8';
const MAX_PROMPT_LENGTH = 4000;

async function handleApiAi(request, env) {
  if (request.method === 'OPTIONS') {
    return new Response(null, {
      status: 204,
      headers: { Allow: 'POST, OPTIONS' },
    });
  }
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed. Use POST /api/ai.' }, {
      status: 405,
      headers: { Allow: 'POST, OPTIONS' },
    });
  }
  if (!env?.AI || typeof env.AI.run !== 'function') {
    return Response.json(
      { error: 'Workers AI is not configured for this environment yet.' },
      { status: 503 },
    );
  }
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }
  const prompt = typeof body?.prompt === 'string' ? body.prompt.trim() : '';
  if (!prompt || prompt.length > MAX_PROMPT_LENGTH) {
    return Response.json(
      { error: `prompt must be a non-empty string of at most ${MAX_PROMPT_LENGTH} characters.` },
      { status: 400 },
    );
  }
  try {
    const result = await env.AI.run(MODEL, { prompt });
    return Response.json({ model: MODEL, result });
  } catch (error) {
    console.error('Workers AI request failed', error instanceof Error ? error.message : error);
    return Response.json({ error: 'Workers AI request failed.' }, { status: 502 });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/ai') {
      return handleApiAi(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
