interface KVNamespace {
  get(key: string, type: 'json'): Promise<unknown>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  CHISPA_CMS?: KVNamespace;
}

const headers = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => {
  try {
    const enq = (await request.json()) as Record<string, unknown>;
    if (!enq || typeof enq !== 'object') {
      return new Response(JSON.stringify({ ok: false }), { status: 400, headers });
    }
    if (!env.CHISPA_CMS) {
      return new Response(JSON.stringify({ ok: true, enquiry: enq }), { status: 200, headers });
    }
    const existing = ((await env.CHISPA_CMS.get('crm-enquiries', 'json')) as unknown[]) || [];
    const next = [enq, ...(Array.isArray(existing) ? existing : [])].slice(0, 200);
    await env.CHISPA_CMS.put('crm-enquiries', JSON.stringify(next));
    return new Response(JSON.stringify({ ok: true, enquiry: enq }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 500, headers });
  }
};

export const onRequestPatch = async ({ request, env }: { request: Request; env: Env }) => {
  try {
    const body = (await request.json()) as { id?: string; status?: string };
    if (!env.CHISPA_CMS || !body.id || !body.status) {
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }
    const existing = ((await env.CHISPA_CMS.get('crm-enquiries', 'json')) as Array<Record<string, unknown>>) || [];
    const next = existing.map((e) =>
      e.id === body.id ? { ...e, status: body.status } : e
    );
    await env.CHISPA_CMS.put('crm-enquiries', JSON.stringify(next));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 500, headers });
  }
};
