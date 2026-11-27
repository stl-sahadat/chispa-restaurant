interface KVNamespace {
  get(key: string, type: 'json' | 'text'): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  CHISPA_CMS?: KVNamespace;
}

const PIN_KEY = 'admin-pin-hash';
const DEFAULT_PIN_HASH =
  '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92';

const headers = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

async function sha256Hex(value: string): Promise<string> {
  const data = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  try {
    const body = (await request.json()) as {
      action?: string;
      pin?: string;
      currentPin?: string;
      newPin?: string;
    };

    const storedHash =
      ((await env.CHISPA_CMS?.get(PIN_KEY, 'text')) as string | null) || DEFAULT_PIN_HASH;

    if (body.action === 'verify') {
      const clean = String(body.pin || '').replace(/\D/g, '');
      const candidate = await sha256Hex(clean);
      if (candidate === storedHash) {
        return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
      }
      return new Response(
        JSON.stringify({ ok: false, error: 'Incorrect number passcode.' }),
        { status: 401, headers }
      );
    }

    if (body.action === 'change') {
      const curClean = String(body.currentPin || '').replace(/\D/g, '');
      const nextClean = String(body.newPin || '').replace(/\D/g, '');
      if (nextClean.length < 4 || nextClean.length > 8) {
        return new Response(
          JSON.stringify({ ok: false, error: 'New passcode must be 4 to 8 digits.' }),
          { status: 400, headers }
        );
      }
      const curHash = await sha256Hex(curClean);
      if (curHash !== storedHash) {
        return new Response(
          JSON.stringify({ ok: false, error: 'Current passcode does not match.' }),
          { status: 401, headers }
        );
      }
      if (!env.CHISPA_CMS) {
        return new Response(
          JSON.stringify({ ok: false, error: 'Storage unavailable' }),
          { status: 503, headers }
        );
      }
      const nextHash = await sha256Hex(nextClean);
      await env.CHISPA_CMS.put(PIN_KEY, nextHash);
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }

    return new Response(JSON.stringify({ ok: false, error: 'Unknown action' }), {
      status: 400,
      headers,
    });
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Auth error' }), {
      status: 500,
      headers,
    });
  }
};
