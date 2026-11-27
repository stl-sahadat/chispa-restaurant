interface KVNamespace {
  get(key: string, type: 'json'): Promise<unknown>;
}

interface Env {
  CHISPA_CMS?: KVNamespace;
}

const headers = {
  'Content-Type': 'application/json',
  'Cache-Control': 'no-store',
};

export const onRequestGet = async ({ env }: { env: Env }) => {
  try {
    if (!env.CHISPA_CMS) {
      return new Response(
        JSON.stringify({ ok: true, orders: [], enquiries: [], analytics: null }),
        { status: 200, headers }
      );
    }
    const [orders, enquiries, analytics] = await Promise.all([
      env.CHISPA_CMS.get('crm-orders', 'json'),
      env.CHISPA_CMS.get('crm-enquiries', 'json'),
      env.CHISPA_CMS.get('crm-analytics', 'json'),
    ]);

    return new Response(
      JSON.stringify({
        ok: true,
        orders: Array.isArray(orders) ? orders : [],
        enquiries: Array.isArray(enquiries) ? enquiries : [],
        analytics: analytics || null,
      }),
      { status: 200, headers }
    );
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Failed to load CRM' }), {
      status: 500,
      headers,
    });
  }
};
