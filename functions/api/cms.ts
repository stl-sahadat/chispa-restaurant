interface KVNamespace {
  get(key: string, type: 'json'): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
  delete(key: string): Promise<void>;
}

interface Env {
  CHISPA_CMS?: KVNamespace;
}

const DATA_KEY = 'site-data';

const corsHeaders = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

export const onRequestGet = async ({ env }: { env: Env }) => {
  try {
    if (!env.CHISPA_CMS) {
      return new Response(
        JSON.stringify({ ok: true, data: null, source: 'no-binding' }),
        { status: 200, headers: corsHeaders }
      );
    }
    const stored = await env.CHISPA_CMS.get(DATA_KEY, 'json');
    return new Response(
      JSON.stringify({ ok: true, data: stored || null, source: 'kv' }),
      { status: 200, headers: corsHeaders }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Failed to load CMS data' }),
      { status: 500, headers: corsHeaders }
    );
  }
};

export const onRequestPut = async ({ request, env }: { request: Request; env: Env }) => {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object') {
      return new Response(
        JSON.stringify({ ok: false, error: 'Invalid payload' }),
        { status: 400, headers: corsHeaders }
      );
    }

    if (!env.CHISPA_CMS) {
      return new Response(
        JSON.stringify({ ok: false, error: 'KV namespace not bound' }),
        { status: 503, headers: corsHeaders }
      );
    }

    await env.CHISPA_CMS.put(DATA_KEY, JSON.stringify(body));
    return new Response(
      JSON.stringify({ ok: true, source: 'kv' }),
      { status: 200, headers: corsHeaders }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Failed to save CMS data' }),
      { status: 500, headers: corsHeaders }
    );
  }
};

export const onRequestDelete = async ({ env }: { env: Env }) => {
  try {
    if (env.CHISPA_CMS) {
      await env.CHISPA_CMS.delete(DATA_KEY);
    }
    return new Response(
      JSON.stringify({ ok: true, source: env.CHISPA_CMS ? 'kv' : 'no-binding' }),
      { status: 200, headers: corsHeaders }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ ok: false, error: 'Failed to reset CMS data' }),
      { status: 500, headers: corsHeaders }
    );
  }
};
