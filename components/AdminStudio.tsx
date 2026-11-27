'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BarChart3,
  ExternalLink,
  FileEdit,
  KeyRound,
  LayoutDashboard,
  LogOut,
  MoreVertical,
  MousePointerClick,
  RefreshCw,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react';
import { useSiteData } from '@/components/SiteDataProvider';
import {
  CrmBundle,
  emptyAnalytics,
  fetchCrmBundle,
  OrderStatus,
  updateCrmEnquiryStatus,
  updateCrmOrderStatus,
} from '@/lib/crm';
import {
  AdminPinGate,
  isAdminUnlocked,
  lockAdminSession,
} from '@/components/admin/AdminPinGate';
import {
  CrmSectionKey,
  CustomersCrmView,
  DashboardView,
  OrdersView,
  ProductsAnalyticsView,
  SecurityView,
  VisitorsAnalyticsView,
} from '@/components/admin/CrmViews';
import { SiteContentEditor } from '@/components/admin/SiteContentEditor';

type AdminSection = CrmSectionKey | 'editor';

const NAV_ITEMS: {
  id: AdminSection;
  label: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    desc: 'Sales, visitors, and store overview',
    icon: LayoutDashboard,
  },
  {
    id: 'orders',
    label: 'Orders',
    desc: 'Customer pickup orders & kitchen status',
    icon: ShoppingBag,
  },
  {
    id: 'products',
    label: 'Products & Clicks',
    desc: 'Most clicked & top selling dishes',
    icon: MousePointerClick,
  },
  {
    id: 'customers',
    label: 'Customers & Catering',
    desc: 'Customer list and event enquiries',
    icon: Users,
  },
  {
    id: 'visitors',
    label: 'Visitor Analytics',
    desc: 'Traffic sources, pages, and devices',
    icon: BarChart3,
  },
  {
    id: 'editor',
    label: 'Edit Website',
    desc: 'Change text, prices, and photos',
    icon: FileEdit,
  },
  {
    id: 'security',
    label: 'Number Passcode',
    desc: 'Update admin login password',
    icon: KeyRound,
  },
];

export default function AdminStudio() {
  const { data } = useSiteData();
  const [unlocked, setUnlocked] = useState(false);
  const [section, setSection] = useState<AdminSection>('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loadingCrm, setLoadingCrm] = useState(false);
  const [crm, setCrm] = useState<CrmBundle>({
    orders: [],
    enquiries: [],
    analytics: emptyAnalytics(),
  });

  useEffect(() => {
    setUnlocked(isAdminUnlocked());
  }, []);

  const refreshCrm = useCallback(async () => {
    setLoadingCrm(true);
    const next = await fetchCrmBundle();
    setCrm(next);
    setLoadingCrm(false);
  }, []);

  useEffect(() => {
    if (unlocked) {
      refreshCrm();
    }
  }, [unlocked, refreshCrm]);

  const handleOrderStatusChange = async (id: string, status: OrderStatus) => {
    setCrm((prev) => ({
      ...prev,
      orders: prev.orders.map((o) => (o.id === id ? { ...o, status } : o)),
    }));
    await updateCrmOrderStatus(id, status);
  };

  const handleEnquiryStatusChange = async (
    id: string,
    status: 'new' | 'contacted' | 'booked'
  ) => {
    setCrm((prev) => ({
      ...prev,
      enquiries: prev.enquiries.map((e) => (e.id === id ? { ...e, status } : e)),
    }));
    await updateCrmEnquiryStatus(id, status);
  };

  if (!unlocked) {
    return (
      <AdminPinGate
        brandName={data.brand.name}
        onUnlock={() => setUnlocked(true)}
      />
    );
  }

  const activeNav = NAV_ITEMS.find((item) => item.id === section) || NAV_ITEMS[0];
  const pendingCount = crm.orders.filter(
    (o) => o.status === 'pending' || o.status === 'preparing'
  ).length;

  const selectSection = (next: AdminSection) => {
    setSection(next);
    setDrawerOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#fff8ee] text-[#193d2d] pb-20">
      {/* Top CRM Header */}
      <header className="sticky top-0 z-30 border-b border-[#193d2d]/10 bg-[#fff8ee]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 m:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#193d2d] font-display text-[20px] text-[#fccb3b] shadow-sm">
              {(data.brand.name || 'C').slice(0, 1)}
            </span>
            <div className="min-w-0">
              <h1 className="truncate font-display text-[20px] leading-none text-[#193d2d]">
                {data.brand.name} CRM
              </h1>
              <p className="mt-1 truncate text-[12px] text-[#193d2d]/60">
                {activeNav.label} — {activeNav.desc}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={refreshCrm}
              disabled={loadingCrm}
              aria-label="Refresh analytics"
              title="Refresh data"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#193d2d]/15 bg-white text-[#193d2d] transition hover:border-[#009563] hover:text-[#009563] disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${loadingCrm ? 'animate-spin' : ''}`} />
            </button>

            <Link
              href="/"
              target="_blank"
              className="hidden items-center gap-1.5 rounded-full border border-[#193d2d]/15 bg-white px-4 py-2 text-[13px] font-semibold text-[#193d2d] transition hover:border-[#193d2d]/35 min-[460px]:inline-flex"
            >
              <span>View Store</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#193d2d] px-3.5 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#24543e]"
            >
              <MoreVertical className="h-4 w-4" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Active Section */}
      <main className="mx-auto mt-6 max-w-6xl px-4 m:px-8">
        {section === 'dashboard' && (
          <DashboardView
            data={data}
            crm={crm}
            onNavigate={(sec) => selectSection(sec)}
            onOrderStatusChange={handleOrderStatusChange}
          />
        )}
        {section === 'orders' && (
          <OrdersView crm={crm} onOrderStatusChange={handleOrderStatusChange} />
        )}
        {section === 'products' && <ProductsAnalyticsView data={data} crm={crm} />}
        {section === 'customers' && (
          <CustomersCrmView
            crm={crm}
            onEnquiryStatusChange={handleEnquiryStatusChange}
          />
        )}
        {section === 'visitors' && <VisitorsAnalyticsView crm={crm} />}
        {section === 'editor' && <SiteContentEditor />}
        {section === 'security' && <SecurityView />}
      </main>

      {/* Right-Side Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-[#193d2d]/35 backdrop-blur-xs"
            />

            <motion.aside
              aria-label="Admin Navigation Drawer"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 34 }}
              className="relative z-10 flex h-full w-[min(86vw,21rem)] flex-col border-l border-[#193d2d]/12 bg-[#fffdf8] p-5 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#193d2d]/10 pb-4">
                <div>
                  <p className="font-display text-[20px] leading-none text-[#193d2d]">
                    {data.brand.name} Menu
                  </p>
                  <p className="mt-1 text-[12px] text-[#193d2d]/60">
                    Store CRM & Website Controls
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#193d2d]/15 bg-white text-[#193d2d] hover:bg-[#fff1dc]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-4 flex-1 space-y-1.5 overflow-y-auto pr-1">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const active = section === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => selectSection(item.id)}
                      className={`flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left transition ${
                        active
                          ? 'bg-[#193d2d] text-white shadow-sm'
                          : 'text-[#193d2d] hover:bg-[#fff4e0]'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <Icon
                          className={`h-4 w-4 shrink-0 ${
                            active ? 'text-[#fccb3b]' : 'text-[#193d2d]/70'
                          }`}
                        />
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-bold">{item.label}</p>
                          <p
                            className={`truncate text-[11px] ${
                              active ? 'text-white/75' : 'text-[#193d2d]/55'
                            }`}
                          >
                            {item.desc}
                          </p>
                        </div>
                      </div>

                      {item.id === 'orders' && pendingCount > 0 && (
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                            active
                              ? 'bg-[#fccb3b] text-[#193d2d]'
                              : 'bg-[#e30e36] text-white'
                          }`}
                        >
                          {pendingCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-4 space-y-2 border-t border-[#193d2d]/10 pt-4">
                <Link
                  href="/"
                  target="_blank"
                  onClick={() => setDrawerOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#193d2d]/15 bg-white py-2.5 text-[13px] font-semibold text-[#193d2d] hover:border-[#193d2d]/35"
                >
                  <span>View Live Store</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    lockAdminSession();
                    setDrawerOpen(false);
                    setUnlocked(false);
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#e30e36]/25 bg-[#e30e36]/8 py-2.5 text-[13px] font-semibold text-[#b30a29] hover:bg-[#e30e36] hover:text-white"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Lock Dashboard</span>
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
