'use client';

import React, { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Calendar,
  Eye,
  KeyRound,
  Monitor,
  MousePointerClick,
  Phone,
  Search,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Users,
  Wallet,
} from 'lucide-react';
import { FullSiteData } from '@/data/site';
import { CrmBundle, OrderStatus } from '@/lib/crm';
import { SpotlightCard } from '@/components/admin/SpotlightCard';
import { changeAdminPin } from '@/components/admin/AdminPinGate';

function formatBdt(amount: number): string {
  return `৳${Math.round(amount).toLocaleString('en-US')}`;
}

function formatShortTime(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

const ORDER_STATUS_STYLE: Record<OrderStatus, string> = {
  pending: 'bg-[#fccb3b]/25 text-[#7a5800] border-[#fccb3b]/50',
  preparing: 'bg-[#009563]/15 text-[#006b47] border-[#009563]/30',
  ready: 'bg-[#193d2d] text-[#fccb3b] border-[#193d2d]',
  completed: 'bg-[#009563] text-white border-[#009563]',
  cancelled: 'bg-[#e30e36]/12 text-[#a80927] border-[#e30e36]/25',
};

export type CrmSectionKey =
  | 'dashboard'
  | 'orders'
  | 'products'
  | 'customers'
  | 'visitors'
  | 'security';

function useProductStats(data: FullSiteData, crm: CrmBundle) {
  return useMemo(() => {
    const map = new Map<
      string,
      {
        name: string;
        category: string;
        priceBdt: number;
        photo?: string;
        clicks: number;
        soldQty: number;
        revenueBdt: number;
      }
    >();

    for (const sec of data.menuPage.sections) {
      for (const dish of sec.dishes) {
        map.set(dish.name, {
          name: dish.name,
          category: sec.title,
          priceBdt: Math.round(dish.price * 100),
          photo: dish.photo,
          clicks: crm.analytics.productClicks[dish.name]?.clicks || 0,
          soldQty: 0,
          revenueBdt: 0,
        });
      }
    }

    for (const [key, stat] of Object.entries(crm.analytics.productClicks)) {
      if (!map.has(key)) {
        map.set(key, {
          name: stat.name,
          category: stat.category || 'Menu',
          priceBdt: 0,
          clicks: stat.clicks || 0,
          soldQty: 0,
          revenueBdt: 0,
        });
      }
    }

    for (const order of crm.orders) {
      if (order.status === 'cancelled') continue;
      for (const item of order.items) {
        const entry = map.get(item.name);
        const unitBdt = Math.round(item.price * 100);
        if (entry) {
          entry.soldQty += item.qty;
          entry.revenueBdt += unitBdt * item.qty;
        } else {
          map.set(item.name, {
            name: item.name,
            category: item.category || 'Menu',
            priceBdt: unitBdt,
            clicks: 0,
            soldQty: item.qty,
            revenueBdt: unitBdt * item.qty,
          });
        }
      }
    }

    return Array.from(map.values()).sort(
      (a, b) => b.soldQty * 10 + b.clicks - (a.soldQty * 10 + a.clicks)
    );
  }, [data, crm]);
}

function Last7DaysChart({ dailyVisits }: { dailyVisits: Record<string, number> }) {
  const days = useMemo(() => {
    const list: { key: string; label: string; count: number }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const label = d.toLocaleDateString('en-US', { weekday: 'short' });
      list.push({ key, label, count: dailyVisits[key] || 0 });
    }
    return list;
  }, [dailyVisits]);

  const maxCount = Math.max(1, ...days.map((d) => d.count));

  return (
    <div className="mt-4 flex h-44 items-end gap-2.5 pt-4">
      {days.map((day) => {
        const pct = Math.max(8, Math.round((day.count / maxCount) * 100));
        return (
          <div key={day.key} className="flex flex-1 flex-col items-center gap-2">
            <span className="text-[11px] font-bold text-[#193d2d]/75">{day.count}</span>
            <div className="flex h-28 w-full items-end rounded-xl bg-[#fff4e0] p-1">
              <div
                style={{ height: `${pct}%` }}
                className="w-full rounded-lg bg-[#009563] transition-all duration-500"
              />
            </div>
            <span className="text-[11px] font-semibold text-[#193d2d]/60">{day.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export function DashboardView({
  data,
  crm,
  onNavigate,
  onOrderStatusChange,
}: {
  data: FullSiteData;
  crm: CrmBundle;
  onNavigate: (sec: CrmSectionKey) => void;
  onOrderStatusChange: (id: string, status: OrderStatus) => Promise<void>;
}) {
  const productStats = useProductStats(data, crm);

  const totalRevenueBdt = useMemo(
    () =>
      crm.orders
        .filter((o) => o.status !== 'cancelled')
        .reduce((sum, o) => sum + (o.totalBdt || 0), 0),
    [crm.orders]
  );

  const pendingOrders = crm.orders.filter(
    (o) => o.status === 'pending' || o.status === 'preparing'
  ).length;

  const totalClicks = Object.values(crm.analytics.productClicks).reduce(
    (sum, p) => sum + (p.clicks || 0),
    0
  );

  const topClicked = [...productStats].sort((a, b) => b.clicks - a.clicks)[0];
  const topProducts = productStats.slice(0, 5);
  const recentOrders = crm.orders.slice(0, 6);

  return (
    <div className="space-y-6">
      {/* KPI Bento Grid */}
      <div className="grid gap-4 min-[560px]:grid-cols-2 l:grid-cols-4">
        <SpotlightCard>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/60">
                Website Visits
              </p>
              <p className="mt-2 font-display text-[32px] leading-none text-[#193d2d]">
                {crm.analytics.totalVisits.toLocaleString('en-US')}
              </p>
              <p className="mt-2 text-[12px] text-[#193d2d]/65">
                {crm.analytics.uniqueVisitorIds.length} unique visitors tracked
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#009563]/12 text-[#007d53]">
              <Eye className="h-5 w-5" />
            </span>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/60">
                Product Clicks
              </p>
              <p className="mt-2 font-display text-[32px] leading-none text-[#193d2d]">
                {totalClicks.toLocaleString('en-US')}
              </p>
              <p className="mt-2 truncate text-[12px] text-[#193d2d]/65">
                {topClicked && topClicked.clicks > 0
                  ? `Top: ${topClicked.name}`
                  : 'Tracking menu dish clicks'}
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#fccb3b]/30 text-[#7d5a00]">
              <MousePointerClick className="h-5 w-5" />
            </span>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/60">
                Pickup Orders
              </p>
              <p className="mt-2 font-display text-[32px] leading-none text-[#193d2d]">
                {crm.orders.length.toLocaleString('en-US')}
              </p>
              <p className="mt-2 text-[12px] text-[#193d2d]/65">
                {pendingOrders} active in kitchen
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e30e36]/12 text-[#b80b2c]">
              <ShoppingBag className="h-5 w-5" />
            </span>
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/60">
                Total Sales
              </p>
              <p className="mt-2 font-display text-[32px] leading-none text-[#193d2d]">
                {formatBdt(totalRevenueBdt)}
              </p>
              <p className="mt-2 text-[12px] text-[#193d2d]/65">
                {crm.enquiries.length} catering enquiries
              </p>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#193d2d] text-[#fccb3b]">
              <Wallet className="h-5 w-5" />
            </span>
          </div>
        </SpotlightCard>
      </div>

      {/* Charts & Top Products */}
      <div className="grid gap-6 l:grid-cols-2">
        <SpotlightCard>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[21px] leading-tight text-[#193d2d]">
                7-Day Visitor Traffic
              </h2>
              <p className="mt-0.5 text-[12px] text-[#193d2d]/60">
                Daily page visits across Home, Menu, Catering, and Visit pages
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('visitors')}
              className="inline-flex items-center gap-1 rounded-full border border-[#193d2d]/15 px-3 py-1.5 text-[12px] font-semibold text-[#193d2d] hover:border-[#009563] hover:text-[#009563]"
            >
              <span>Details</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
          <Last7DaysChart dailyVisits={crm.analytics.dailyVisits} />
        </SpotlightCard>

        <SpotlightCard>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-[21px] leading-tight text-[#193d2d]">
                Top Clicked & Sold Items
              </h2>
              <p className="mt-0.5 text-[12px] text-[#193d2d]/60">
                Dishes drawing the most interest and orders
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('products')}
              className="inline-flex items-center gap-1 rounded-full border border-[#193d2d]/15 px-3 py-1.5 text-[12px] font-semibold text-[#193d2d] hover:border-[#009563] hover:text-[#009563]"
            >
              <span>All Items</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-4 space-y-2.5">
            {topProducts.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-3 rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/55 p-2.5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-[#f5e7cf]">
                    {item.photo ? (
                      <img
                        src={item.photo}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    ) : null}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-bold text-[#193d2d]">{item.name}</p>
                    <p className="text-[11px] text-[#193d2d]/60">
                      {item.category} · {formatBdt(item.priceBdt)}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-4 text-right">
                  <div>
                    <p className="text-[13px] font-bold text-[#193d2d]">{item.clicks}</p>
                    <p className="text-[10px] uppercase tracking-wider text-[#193d2d]/55">
                      Clicks
                    </p>
                  </div>
                  <div>
                    <p className="text-[13px] font-bold text-[#007d53]">{item.soldQty}</p>
                    <p className="text-[10px] uppercase tracking-wider text-[#193d2d]/55">
                      Sold
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>

      {/* Latest Customer Orders Table */}
      <SpotlightCard>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-[21px] leading-tight text-[#193d2d]">
              Recent Customer Orders
            </h2>
            <p className="mt-0.5 text-[12px] text-[#193d2d]/60">
              Live pickup orders placed from the website with customer details
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('orders')}
            className="inline-flex items-center gap-1 rounded-full bg-[#193d2d] px-4 py-2 text-[12px] font-semibold text-white hover:bg-[#24533e]"
          >
            <span>Manage All Orders</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {recentOrders.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-[#193d2d]/18 bg-[#fff6e9]/50 p-8 text-center">
            <p className="font-display text-[18px] text-[#193d2d]">No orders recorded yet</p>
            <p className="mt-1 text-[13px] text-[#193d2d]/65">
              Whenever a customer places a pickup order from the menu, their name, phone, and dishes will appear here right away.
            </p>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#193d2d]/12 text-[11px] uppercase tracking-wider text-[#193d2d]/60">
                  <th className="pb-2.5 font-semibold">Order</th>
                  <th className="pb-2.5 font-semibold">Customer</th>
                  <th className="pb-2.5 font-semibold">Items Ordered</th>
                  <th className="pb-2.5 font-semibold">Total</th>
                  <th className="pb-2.5 font-semibold">Status</th>
                  <th className="pb-2.5 text-right font-semibold">Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#193d2d]/8">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-[#fff6e9]/45">
                    <td className="py-3 font-bold text-[#193d2d]">{order.id}</td>
                    <td className="py-3">
                      <p className="font-semibold text-[#193d2d]">{order.customerName}</p>
                      <p className="text-[11px] text-[#193d2d]/60">{order.customerPhone}</p>
                    </td>
                    <td className="py-3 text-[#193d2d]/80">
                      {order.items.map((i) => `${i.qty}x ${i.name}`).join(', ')}
                    </td>
                    <td className="py-3 font-bold text-[#193d2d]">{formatBdt(order.totalBdt)}</td>
                    <td className="py-3">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          onOrderStatusChange(order.id, e.target.value as OrderStatus)
                        }
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase outline-none ${ORDER_STATUS_STYLE[order.status]}`}
                      >
                        <option value="pending">Pending</option>
                        <option value="preparing">Preparing</option>
                        <option value="ready">Ready</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="py-3 text-right text-[12px] text-[#193d2d]/60">
                      {formatShortTime(order.createdAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SpotlightCard>
    </div>
  );
}

export function OrdersView({
  crm,
  onOrderStatusChange,
}: {
  crm: CrmBundle;
  onOrderStatusChange: (id: string, status: OrderStatus) => Promise<void>;
}) {
  const [filter, setFilter] = useState<'all' | OrderStatus>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return crm.orders.filter((o) => {
      if (filter !== 'all' && o.status !== filter) return false;
      if (!q) return true;
      return (
        o.customerName.toLowerCase().includes(q) ||
        o.customerPhone.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q) ||
        o.items.some((i) => i.name.toLowerCase().includes(q))
      );
    });
  }, [crm.orders, filter, query]);

  return (
    <div className="space-y-5">
      <SpotlightCard>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-1.5">
            {(['all', 'pending', 'preparing', 'ready', 'completed', 'cancelled'] as const).map(
              (st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setFilter(st)}
                  className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold capitalize transition ${
                    filter === st
                      ? 'bg-[#193d2d] text-white'
                      : 'border border-[#193d2d]/15 bg-white text-[#193d2d]/75 hover:border-[#193d2d]/35'
                  }`}
                >
                  {st}
                </button>
              )
            )}
          </div>

          <div className="relative w-full min-[560px]:w-64">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#193d2d]/45" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search customer, phone, item..."
              className="w-full rounded-full border border-[#193d2d]/15 bg-white py-2 pl-9 pr-4 text-[13px] text-[#193d2d] outline-none focus:border-[#009563]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#193d2d]/18 bg-[#fff6e9]/50 p-10 text-center">
            <p className="font-display text-[19px] text-[#193d2d]">No matching orders</p>
            <p className="mt-1 text-[13px] text-[#193d2d]/65">
              Orders submitted through the Order Pickup modal appear here automatically.
            </p>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 m:grid-cols-2">
            {filtered.map((order) => (
              <div
                key={order.id}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-[#193d2d]/12 bg-white p-4 shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#193d2d]/55">
                        {order.id} · {formatShortTime(order.createdAt)}
                      </span>
                      <h3 className="mt-0.5 font-display text-[19px] text-[#193d2d]">
                        {order.customerName}
                      </h3>
                      <a
                        href={`tel:${order.customerPhone}`}
                        className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#007d53] hover:underline"
                      >
                        <Phone className="h-3 w-3" />
                        <span>{order.customerPhone}</span>
                      </a>
                    </div>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        onOrderStatusChange(order.id, e.target.value as OrderStatus)
                      }
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-bold uppercase outline-none ${ORDER_STATUS_STYLE[order.status]}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="preparing">Preparing</option>
                      <option value="ready">Ready</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>

                  <ul className="mt-3 space-y-1 border-t border-dashed border-[#193d2d]/12 pt-2.5 text-[13px]">
                    {order.items.map((item, idx) => (
                      <li key={idx} className="flex items-center justify-between">
                        <span>
                          <strong>{item.qty}x</strong> {item.name}
                        </span>
                        <span className="font-semibold text-[#193d2d]/80">
                          {formatBdt(Math.round(item.price * 100) * item.qty)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {order.notes ? (
                    <p className="mt-2.5 rounded-xl bg-[#fff6e9] px-3 py-2 text-[12px] text-[#193d2d]/80">
                      Note: {order.notes}
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center justify-between border-t border-[#193d2d]/10 pt-2.5">
                  <span className="text-[12px] font-semibold text-[#193d2d]/60">
                    Total (incl. 5% VAT)
                  </span>
                  <span className="font-display text-[19px] text-[#193d2d]">
                    {formatBdt(order.totalBdt)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </SpotlightCard>
    </div>
  );
}

export function ProductsAnalyticsView({ data, crm }: { data: FullSiteData; crm: CrmBundle }) {
  const [sortBy, setSortBy] = useState<'clicks' | 'sold' | 'revenue'>('clicks');
  const productStats = useProductStats(data, crm);

  const sorted = useMemo(() => {
    const copy = [...productStats];
    if (sortBy === 'clicks') copy.sort((a, b) => b.clicks - a.clicks);
    if (sortBy === 'sold') copy.sort((a, b) => b.soldQty - a.soldQty);
    if (sortBy === 'revenue') copy.sort((a, b) => b.revenueBdt - a.revenueBdt);
    return copy;
  }, [productStats, sortBy]);

  return (
    <SpotlightCard>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[22px] text-[#193d2d]">
            Product Performance & Clicks
          </h2>
          <p className="mt-0.5 text-[12px] text-[#193d2d]/60">
            See which menu dishes get clicked most and which bring the highest sales
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {(['clicks', 'sold', 'revenue'] as const).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setSortBy(key)}
              className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold capitalize transition ${
                sortBy === key
                  ? 'bg-[#193d2d] text-white'
                  : 'border border-[#193d2d]/15 bg-white text-[#193d2d]/75'
              }`}
            >
              Sort: {key}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-[13px]">
          <thead>
            <tr className="border-b border-[#193d2d]/12 text-[11px] uppercase tracking-wider text-[#193d2d]/60">
              <th className="pb-2.5 font-semibold">Dish / Product</th>
              <th className="pb-2.5 font-semibold">Category</th>
              <th className="pb-2.5 font-semibold">Unit Price</th>
              <th className="pb-2.5 font-semibold">Clicks</th>
              <th className="pb-2.5 font-semibold">Qty Sold</th>
              <th className="pb-2.5 text-right font-semibold">Sales Revenue</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#193d2d]/8">
            {sorted.map((item) => (
              <tr key={item.name} className="hover:bg-[#fff6e9]/45">
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 shrink-0 overflow-hidden rounded-xl bg-[#f5e7cf]">
                      {item.photo ? (
                        <img
                          src={item.photo}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      ) : null}
                    </div>
                    <span className="font-bold text-[#193d2d]">{item.name}</span>
                  </div>
                </td>
                <td className="py-3 text-[#193d2d]/70">{item.category}</td>
                <td className="py-3 font-semibold text-[#193d2d]">{formatBdt(item.priceBdt)}</td>
                <td className="py-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#fccb3b]/25 px-2.5 py-0.5 text-[12px] font-bold text-[#755400]">
                    {item.clicks}
                  </span>
                </td>
                <td className="py-3">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#009563]/12 px-2.5 py-0.5 text-[12px] font-bold text-[#006b47]">
                    {item.soldQty}
                  </span>
                </td>
                <td className="py-3 text-right font-bold text-[#193d2d]">
                  {formatBdt(item.revenueBdt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SpotlightCard>
  );
}

export function CustomersCrmView({
  crm,
  onEnquiryStatusChange,
}: {
  crm: CrmBundle;
  onEnquiryStatusChange: (id: string, status: 'new' | 'contacted' | 'booked') => Promise<void>;
}) {
  const [subTab, setSubTab] = useState<'customers' | 'enquiries'>('customers');

  const customers = useMemo(() => {
    const map = new Map<
      string,
      { name: string; phone: string; orderCount: number; totalSpent: number; lastOrder: string }
    >();

    for (const o of crm.orders) {
      const key = o.customerPhone || o.customerName;
      const existing = map.get(key);
      const spent = o.status === 'cancelled' ? 0 : o.totalBdt;
      if (existing) {
        existing.orderCount += 1;
        existing.totalSpent += spent;
        if (o.createdAt > existing.lastOrder) {
          existing.lastOrder = o.createdAt;
          existing.name = o.customerName;
        }
      } else {
        map.set(key, {
          name: o.customerName,
          phone: o.customerPhone,
          orderCount: 1,
          totalSpent: spent,
          lastOrder: o.createdAt,
        });
      }
    }

    return Array.from(map.values()).sort((a, b) => b.totalSpent - a.totalSpent);
  }, [crm.orders]);

  return (
    <SpotlightCard>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-[22px] text-[#193d2d]">
            Customers & Catering CRM
          </h2>
          <p className="mt-0.5 text-[12px] text-[#193d2d]/60">
            Repeat customers from pickup orders and event catering enquiries
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab('customers')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold ${
              subTab === 'customers'
                ? 'bg-[#193d2d] text-white'
                : 'border border-[#193d2d]/15 bg-white text-[#193d2d]'
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            <span>Customers ({customers.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('enquiries')}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[12px] font-semibold ${
              subTab === 'enquiries'
                ? 'bg-[#193d2d] text-white'
                : 'border border-[#193d2d]/15 bg-white text-[#193d2d]'
            }`}
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Catering ({crm.enquiries.length})</span>
          </button>
        </div>
      </div>

      {subTab === 'customers' ? (
        customers.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-[#193d2d]/18 bg-[#fff6e9]/50 p-10 text-center">
            <p className="font-display text-[19px] text-[#193d2d]">No customer records yet</p>
            <p className="mt-1 text-[13px] text-[#193d2d]/65">
              Customers who order online are saved automatically with order totals.
            </p>
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-[13px]">
              <thead>
                <tr className="border-b border-[#193d2d]/12 text-[11px] uppercase tracking-wider text-[#193d2d]/60">
                  <th className="pb-2.5 font-semibold">Customer Name</th>
                  <th className="pb-2.5 font-semibold">Phone</th>
                  <th className="pb-2.5 font-semibold">Orders</th>
                  <th className="pb-2.5 font-semibold">Total Spent</th>
                  <th className="pb-2.5 text-right font-semibold">Last Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#193d2d]/8">
                {customers.map((c, idx) => (
                  <tr key={idx} className="hover:bg-[#fff6e9]/45">
                    <td className="py-3 font-bold text-[#193d2d]">{c.name}</td>
                    <td className="py-3 text-[#007d53] font-semibold">{c.phone}</td>
                    <td className="py-3">{c.orderCount}</td>
                    <td className="py-3 font-bold text-[#193d2d]">{formatBdt(c.totalSpent)}</td>
                    <td className="py-3 text-right text-[12px] text-[#193d2d]/60">
                      {formatShortTime(c.lastOrder)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : crm.enquiries.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-[#193d2d]/18 bg-[#fff6e9]/50 p-10 text-center">
          <p className="font-display text-[19px] text-[#193d2d]">No catering requests yet</p>
          <p className="mt-1 text-[13px] text-[#193d2d]/65">
            Enquiries sent from the Catering page will appear here.
          </p>
        </div>
      ) : (
        <div className="mt-5 grid gap-4 m:grid-cols-2">
          {crm.enquiries.map((enq) => (
            <div
              key={enq.id}
              className="space-y-2.5 rounded-2xl border border-[#193d2d]/12 bg-white p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-display text-[18px] text-[#193d2d]">{enq.name}</h3>
                  <p className="text-[12px] text-[#193d2d]/70">
                    {enq.email} {enq.phone ? `· ${enq.phone}` : ''}
                  </p>
                </div>
                <select
                  value={enq.status}
                  onChange={(e) =>
                    onEnquiryStatusChange(
                      enq.id,
                      e.target.value as 'new' | 'contacted' | 'booked'
                    )
                  }
                  className="rounded-full border border-[#193d2d]/18 bg-[#fff6e9] px-3 py-1 text-[11px] font-bold uppercase text-[#193d2d]"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="booked">Booked</option>
                </select>
              </div>
              <div className="flex flex-wrap gap-2 text-[12px] font-semibold text-[#193d2d]">
                <span className="rounded-full bg-[#fff1dc] px-3 py-1">
                  Package: {enq.packageName}
                </span>
                <span className="rounded-full bg-[#fff1dc] px-3 py-1">
                  {enq.guests} Guests
                </span>
                <span className="rounded-full bg-[#fff1dc] px-3 py-1">Date: {enq.date}</span>
              </div>
              {enq.notes ? (
                <p className="text-[12px] text-[#193d2d]/75">{enq.notes}</p>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </SpotlightCard>
  );
}

export function VisitorsAnalyticsView({ crm }: { crm: CrmBundle }) {
  const pageEntries = Object.entries(crm.analytics.pageViews).sort((a, b) => b[1] - a[1]);
  const totalDevices = Math.max(
    1,
    crm.analytics.devices.desktop + crm.analytics.devices.mobile
  );
  const mobilePct = Math.round((crm.analytics.devices.mobile / totalDevices) * 100);
  const desktopPct = Math.round((crm.analytics.devices.desktop / totalDevices) * 100);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 l:grid-cols-2">
        <SpotlightCard>
          <div className="flex items-center gap-2.5">
            <TrendingUp className="h-5 w-5 text-[#009563]" />
            <h2 className="font-display text-[21px] text-[#193d2d]">Page Views Breakdown</h2>
          </div>
          <p className="mt-1 text-[12px] text-[#193d2d]/60">
            Total visits across each section of the website
          </p>

          <div className="mt-4 space-y-3">
            {pageEntries.length === 0 ? (
              <p className="text-[13px] text-[#193d2d]/60">Waiting for first page visits...</p>
            ) : (
              pageEntries.map(([route, count]) => {
                const max = pageEntries[0][1] || 1;
                const widthPct = Math.max(6, Math.round((count / max) * 100));
                return (
                  <div key={route} className="space-y-1">
                    <div className="flex justify-between text-[13px] font-semibold">
                      <span>{route === '/' ? '/ (Home)' : route}</span>
                      <span>{count} views</span>
                    </div>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#fff1dc]">
                      <div
                        style={{ width: `${widthPct}%` }}
                        className="h-full rounded-full bg-[#193d2d]"
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </SpotlightCard>

        <SpotlightCard>
          <div className="flex items-center gap-2.5">
            <Activity className="h-5 w-5 text-[#e30e36]" />
            <h2 className="font-display text-[21px] text-[#193d2d]">
              Device Mix & Live Feed
            </h2>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/70 p-3.5">
              <div className="flex items-center gap-2 text-[#193d2d]/70">
                <Monitor className="h-4 w-4" />
                <span className="text-[12px] font-semibold">Desktop</span>
              </div>
              <p className="mt-1.5 font-display text-[24px] text-[#193d2d]">
                {crm.analytics.devices.desktop} ({desktopPct}%)
              </p>
            </div>
            <div className="rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/70 p-3.5">
              <div className="flex items-center gap-2 text-[#193d2d]/70">
                <Smartphone className="h-4 w-4" />
                <span className="text-[12px] font-semibold">Mobile</span>
              </div>
              <p className="mt-1.5 font-display text-[24px] text-[#193d2d]">
                {crm.analytics.devices.mobile} ({mobilePct}%)
              </p>
            </div>
          </div>

          <div className="mt-4 max-h-56 space-y-2 overflow-y-auto pr-1">
            {crm.analytics.recentEvents.slice(0, 12).map((ev, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#193d2d]/8 bg-white px-3 py-2 text-[12px]"
              >
                <div className="min-w-0">
                  <span className="mr-2 rounded bg-[#fff1dc] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#193d2d]">
                    {ev.type}
                  </span>
                  <span className="font-semibold text-[#193d2d]">{ev.label}</span>
                  {ev.detail ? (
                    <span className="ml-1 text-[#193d2d]/55">({ev.detail})</span>
                  ) : null}
                </div>
                <span className="shrink-0 text-[11px] text-[#193d2d]/55">
                  {formatShortTime(ev.at)}
                </span>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
}

export function SecurityView() {
  const [currentPin, setCurrentPin] = useState('');
  const [newPin, setNewPin] = useState('');
  const [confirmPin, setConfirmPin] = useState('');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const handleChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (newPin !== confirmPin) {
      setStatus({ ok: false, text: 'New passcode confirmation does not match.' });
      return;
    }
    setSaving(true);
    const res = await changeAdminPin(currentPin, newPin);
    setSaving(false);
    if (res.ok) {
      setCurrentPin('');
      setNewPin('');
      setConfirmPin('');
      setStatus({ ok: true, text: 'Number passcode updated successfully.' });
    } else {
      setStatus({ ok: false, text: res.error || 'Could not update passcode.' });
    }
  };

  return (
    <SpotlightCard className="max-w-lg">
      <div className="flex items-center gap-2.5">
        <KeyRound className="h-5 w-5 text-[#009563]" />
        <h2 className="font-display text-[22px] text-[#193d2d]">Number Passcode Settings</h2>
      </div>
      <p className="mt-1 text-[13px] text-[#193d2d]/65">
        Protect your admin CRM with a 4 to 8 digit numeric password.
      </p>

      <form onSubmit={handleChange} className="mt-5 space-y-4">
        <div>
          <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/75">
            Current Number Passcode
          </label>
          <input
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={8}
            required
            value={currentPin}
            onChange={(e) => setCurrentPin(e.target.value.replace(/\D/g, ''))}
            placeholder="Enter current digits"
            className="w-full rounded-xl border border-[#193d2d]/15 bg-white px-3.5 py-2.5 text-[14px] tracking-widest text-[#193d2d] outline-none focus:border-[#009563]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/75">
            New Number Passcode (4-8 digits)
          </label>
          <input
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={8}
            required
            value={newPin}
            onChange={(e) => setNewPin(e.target.value.replace(/\D/g, ''))}
            placeholder="Enter new digits"
            className="w-full rounded-xl border border-[#193d2d]/15 bg-white px-3.5 py-2.5 text-[14px] tracking-widest text-[#193d2d] outline-none focus:border-[#009563]"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/75">
            Confirm New Passcode
          </label>
          <input
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={8}
            required
            value={confirmPin}
            onChange={(e) => setConfirmPin(e.target.value.replace(/\D/g, ''))}
            placeholder="Repeat new digits"
            className="w-full rounded-xl border border-[#193d2d]/15 bg-white px-3.5 py-2.5 text-[14px] tracking-widest text-[#193d2d] outline-none focus:border-[#009563]"
          />
        </div>

        {status && (
          <div
            className={`rounded-xl border px-3.5 py-2.5 text-[13px] font-semibold ${
              status.ok
                ? 'border-[#009563]/25 bg-[#009563]/10 text-[#0d593e]'
                : 'border-[#e30e36]/25 bg-[#e30e36]/10 text-[#9c0925]'
            }`}
          >
            {status.text}
          </div>
        )}

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[#193d2d] px-6 py-2.5 text-[13px] font-semibold text-white transition hover:bg-[#24543e] disabled:opacity-50"
        >
          <span>{saving ? 'Updating...' : 'Update Number Passcode'}</span>
        </button>
      </form>
    </SpotlightCard>
  );
}
