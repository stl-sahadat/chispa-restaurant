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
    const order = (await request.json()) as Record<string, unknown>;
    if (!order || typeof order !== 'object') {
      return new Response(JSON.stringify({ ok: false }), { status: 400, headers });
    }
    if (!env.CHISPA_CMS) {
      return new Response(JSON.stringify({ ok: true, order }), { status: 200, headers });
    }
    const existing = ((await env.CHISPA_CMS.get('crm-orders', 'json')) as unknown[]) || [];
    const next = [order, ...(Array.isArray(existing) ? existing : [])].slice(0, 200);
    await env.CHISPA_CMS.put('crm-orders', JSON.stringify(next));

    const analytics = ((await env.CHISPA_CMS.get('crm-analytics', 'json')) as Record<string, unknown>) || {
      totalVisits: 0,
      uniqueVisitorIds: [],
      pageViews: {},
      dailyVisits: {},
      devices: { mobile: 0, desktop: 0 },
      productClicks: {},
      recentEvents: [],
    };
    const prevEvents = Array.isArray(analytics.recentEvents) ? analytics.recentEvents : [];
    analytics.recentEvents = [
      {
        type: 'order',
        label: `Order by ${String(order.customerName || 'Guest')}`,
        detail: `Total ৳${String(order.totalBdt || 0)}`,
        at: String(order.createdAt || new Date().toISOString()),
      },
      ...prevEvents,
    ].slice(0, 40);
    await env.CHISPA_CMS.put('crm-analytics', JSON.stringify(analytics));

    return new Response(JSON.stringify({ ok: true, order }), { status: 200, headers });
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
    const existing = ((await env.CHISPA_CMS.get('crm-orders', 'json')) as Array<Record<string, unknown>>) || [];
    const next = existing.map((o) =>
      o.id === body.id ? { ...o, status: body.status } : o
    );
    await env.CHISPA_CMS.put('crm-orders', JSON.stringify(next));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 500, headers });
  }
};
