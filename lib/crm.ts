export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'completed' | 'cancelled';

export interface CrmOrderItem {
  id: string;
  name: string;
  category: string;
  price: number; // stored in site unit (x100 = BDT)
  qty: number;
}

export interface CrmOrder {
  id: string;
  customerName: string;
  customerPhone: string;
  items: CrmOrderItem[];
  totalBdt: number;
  notes?: string;
  status: OrderStatus;
  createdAt: string;
}

export interface CrmEnquiry {
  id: string;
  name: string;
  email: string;
  phone?: string;
  date: string;
  guests: number;
  packageName: string;
  notes?: string;
  status: 'new' | 'contacted' | 'booked';
  createdAt: string;
}

export interface ProductClickStat {
  name: string;
  category: string;
  clicks: number;
  lastClickedAt: string;
}

export interface RecentCrmEvent {
  type: 'visit' | 'click' | 'order' | 'enquiry';
  label: string;
  detail?: string;
  at: string;
}

export interface AnalyticsState {
  totalVisits: number;
  uniqueVisitorIds: string[];
  pageViews: Record<string, number>;
  dailyVisits: Record<string, number>;
  devices: {
    mobile: number;
    desktop: number;
  };
  productClicks: Record<string, ProductClickStat>;
  recentEvents: RecentCrmEvent[];
}

export interface CrmBundle {
  orders: CrmOrder[];
  enquiries: CrmEnquiry[];
  analytics: AnalyticsState;
}

const CRM_LOCAL_KEY = 'chispa-crm-v1';
const VISITOR_ID_KEY = 'chispa-visitor-id';

export function emptyAnalytics(): AnalyticsState {
  return {
    totalVisits: 0,
    uniqueVisitorIds: [],
    pageViews: {},
    dailyVisits: {},
    devices: { mobile: 0, desktop: 0 },
    productClicks: {},
    recentEvents: [],
  };
}

export function readLocalCrm(): CrmBundle {
  if (typeof window === 'undefined') {
    return { orders: [], enquiries: [], analytics: emptyAnalytics() };
  }
  try {
    const raw = localStorage.getItem(CRM_LOCAL_KEY);
    if (!raw) return { orders: [], enquiries: [], analytics: emptyAnalytics() };
    const parsed = JSON.parse(raw);
    return {
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
      analytics: parsed.analytics
        ? {
            ...emptyAnalytics(),
            ...parsed.analytics,
            devices: {
              mobile: parsed.analytics.devices?.mobile || 0,
              desktop: parsed.analytics.devices?.desktop || 0,
            },
            pageViews: parsed.analytics.pageViews || {},
            dailyVisits: parsed.analytics.dailyVisits || {},
            productClicks: parsed.analytics.productClicks || {},
            uniqueVisitorIds: Array.isArray(parsed.analytics.uniqueVisitorIds)
              ? parsed.analytics.uniqueVisitorIds
              : [],
            recentEvents: Array.isArray(parsed.analytics.recentEvents)
              ? parsed.analytics.recentEvents
              : [],
          }
        : emptyAnalytics(),
    };
  } catch {
    return { orders: [], enquiries: [], analytics: emptyAnalytics() };
  }
}

function writeLocalCrm(next: CrmBundle) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CRM_LOCAL_KEY, JSON.stringify(next));
  } catch {}
}

export function getOrCreateVisitorId(): string {
  if (typeof window === 'undefined') return 'ssr';
  try {
    let vid = localStorage.getItem(VISITOR_ID_KEY);
    if (!vid) {
      vid = `v-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(VISITOR_ID_KEY, vid);
    }
    return vid;
  } catch {
    return `v-${Math.random().toString(36).slice(2, 8)}`;
  }
}

function detectDevice(): 'mobile' | 'desktop' {
  if (typeof window === 'undefined') return 'desktop';
  return window.innerWidth < 768 ? 'mobile' : 'desktop';
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export async function trackPageVisit(path: string) {
  if (typeof window === 'undefined' || path.startsWith('/admin')) return;
  const visitorId = getOrCreateVisitorId();
  const device = detectDevice();
  const day = todayKey();
  const now = new Date().toISOString();

  // Always update local cache too
  const cur = readLocalCrm();
  const a = cur.analytics;
  a.totalVisits += 1;
  if (!a.uniqueVisitorIds.includes(visitorId)) {
    a.uniqueVisitorIds = [...a.uniqueVisitorIds.slice(-499), visitorId];
  }
  a.pageViews[path] = (a.pageViews[path] || 0) + 1;
  a.dailyVisits[day] = (a.dailyVisits[day] || 0) + 1;
  a.devices[device] = (a.devices[device] || 0) + 1;
  a.recentEvents = [
    { type: 'visit' as const, label: `Visited ${path}`, detail: device, at: now },
    ...a.recentEvents,
  ].slice(0, 40);
  writeLocalCrm(cur);

  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'visit', path, visitorId, device }),
      keepalive: true,
    });
  } catch {}
}

export async function trackProductClick(name: string, category: string) {
  if (typeof window === 'undefined' || !name) return;
  const key = name.trim();
  const now = new Date().toISOString();

  const cur = readLocalCrm();
  const prev = cur.analytics.productClicks[key];
  cur.analytics.productClicks[key] = {
    name: key,
    category,
    clicks: (prev?.clicks || 0) + 1,
    lastClickedAt: now,
  };
  cur.analytics.recentEvents = [
    { type: 'click' as const, label: key, detail: category, at: now },
    ...cur.analytics.recentEvents,
  ].slice(0, 40);
  writeLocalCrm(cur);

  try {
    await fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'click', name: key, category }),
      keepalive: true,
    });
  } catch {}
}

export async function submitCrmOrder(
  payload: Omit<CrmOrder, 'id' | 'status' | 'createdAt'>
): Promise<CrmOrder> {
  const order: CrmOrder = {
    ...payload,
    id: `ORD-${Date.now().toString(36).toUpperCase()}`,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  const cur = readLocalCrm();
  cur.orders = [order, ...cur.orders].slice(0, 200);
  cur.analytics.recentEvents = [
    {
      type: 'order' as const,
      label: `Order by ${order.customerName}`,
      detail: `${order.items.reduce((s, i) => s + i.qty, 0)} items`,
      at: order.createdAt,
    },
    ...cur.analytics.recentEvents,
  ].slice(0, 40);
  writeLocalCrm(cur);

  try {
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(order),
    });
    if (res.ok) {
      const json = await res.json();
      if (json.order) return json.order as CrmOrder;
    }
  } catch {}
  return order;
}

export async function updateCrmOrderStatus(id: string, status: OrderStatus) {
  const cur = readLocalCrm();
  cur.orders = cur.orders.map((o) => (o.id === id ? { ...o, status } : o));
  writeLocalCrm(cur);

  try {
    await fetch('/api/orders', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
  } catch {}
}

export async function submitCrmEnquiry(
  payload: Omit<CrmEnquiry, 'id' | 'status' | 'createdAt'>
): Promise<CrmEnquiry> {
  const enquiry: CrmEnquiry = {
    ...payload,
    id: `ENQ-${Date.now().toString(36).toUpperCase()}`,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  const cur = readLocalCrm();
  cur.enquiries = [enquiry, ...cur.enquiries].slice(0, 200);
  cur.analytics.recentEvents = [
    {
      type: 'enquiry' as const,
      label: `Catering from ${enquiry.name}`,
      detail: `${enquiry.guests} guests`,
      at: enquiry.createdAt,
    },
    ...cur.analytics.recentEvents,
  ].slice(0, 40);
  writeLocalCrm(cur);

  try {
    await fetch('/api/enquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(enquiry),
    });
  } catch {}
  return enquiry;
}

export async function updateCrmEnquiryStatus(
  id: string,
  status: CrmEnquiry['status']
) {
  const cur = readLocalCrm();
  cur.enquiries = cur.enquiries.map((e) => (e.id === id ? { ...e, status } : e));
  writeLocalCrm(cur);

  try {
    await fetch('/api/enquiries', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
  } catch {}
}

export async function fetchCrmBundle(): Promise<CrmBundle> {
  const local = readLocalCrm();
  try {
    const res = await fetch('/api/crm', { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json.ok) {
        const merged: CrmBundle = {
          orders: Array.isArray(json.orders) ? json.orders : local.orders,
          enquiries: Array.isArray(json.enquiries) ? json.enquiries : local.enquiries,
          analytics: json.analytics
            ? {
                ...emptyAnalytics(),
                ...json.analytics,
                devices: {
                  mobile: json.analytics.devices?.mobile || 0,
                  desktop: json.analytics.devices?.desktop || 0,
                },
                pageViews: json.analytics.pageViews || {},
                dailyVisits: json.analytics.dailyVisits || {},
                productClicks: json.analytics.productClicks || {},
                uniqueVisitorIds: Array.isArray(json.analytics.uniqueVisitorIds)
                  ? json.analytics.uniqueVisitorIds
                  : [],
                recentEvents: Array.isArray(json.analytics.recentEvents)
                  ? json.analytics.recentEvents
                  : [],
              }
            : local.analytics,
        };
        writeLocalCrm(merged);
        return merged;
      }
    }
  } catch {}
  return local;
}
