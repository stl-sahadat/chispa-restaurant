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
    const body = (await request.json()) as {
      event?: string;
      path?: string;
      visitorId?: string;
      device?: 'mobile' | 'desktop';
      name?: string;
      category?: string;
    };
    if (!env.CHISPA_CMS) {
      return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
    }

    const stored = ((await env.CHISPA_CMS.get('crm-analytics', 'json')) as Record<string, unknown>) || {};
    const analytics = {
      totalVisits: Number(stored.totalVisits || 0),
      uniqueVisitorIds: Array.isArray(stored.uniqueVisitorIds)
        ? (stored.uniqueVisitorIds as string[])
        : [],
      pageViews: (stored.pageViews as Record<string, number>) || {},
      dailyVisits: (stored.dailyVisits as Record<string, number>) || {},
      devices: {
        mobile: Number((stored.devices as Record<string, number>)?.mobile || 0),
        desktop: Number((stored.devices as Record<string, number>)?.desktop || 0),
      },
      productClicks: (stored.productClicks as Record<string, Record<string, unknown>>) || {},
      recentEvents: Array.isArray(stored.recentEvents)
        ? (stored.recentEvents as unknown[])
        : [],
    };

    const now = new Date().toISOString();
    const day = now.slice(0, 10);

    if (body.event === 'visit') {
      const path = String(body.path || '/');
      const vid = String(body.visitorId || 'anon');
      const dev = body.device === 'mobile' ? 'mobile' : 'desktop';
      analytics.totalVisits += 1;
      if (!analytics.uniqueVisitorIds.includes(vid)) {
        analytics.uniqueVisitorIds = [...analytics.uniqueVisitorIds.slice(-499), vid];
      }
      analytics.pageViews[path] = (analytics.pageViews[path] || 0) + 1;
      analytics.dailyVisits[day] = (analytics.dailyVisits[day] || 0) + 1;
      analytics.devices[dev] += 1;
      analytics.recentEvents = [
        { type: 'visit', label: `Visited ${path}`, detail: dev, at: now },
        ...analytics.recentEvents,
      ].slice(0, 40);
    } else if (body.event === 'click' && body.name) {
      const name = String(body.name).trim();
      const cat = String(body.category || 'Menu');
      const prev = analytics.productClicks[name];
      analytics.productClicks[name] = {
        name,
        category: cat,
        clicks: Number(prev?.clicks || 0) + 1,
        lastClickedAt: now,
      };
      analytics.recentEvents = [
        { type: 'click', label: name, detail: cat, at: now },
        ...analytics.recentEvents,
      ].slice(0, 40);
    }

    await env.CHISPA_CMS.put('crm-analytics', JSON.stringify(analytics));
    return new Response(JSON.stringify({ ok: true }), { status: 200, headers });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 500, headers });
  }
};
