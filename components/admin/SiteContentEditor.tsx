'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Download,
  Home,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
  Upload,
  UtensilsCrossed,
} from 'lucide-react';
import { useSiteData } from '@/components/SiteDataProvider';
import {
  CateringPackage,
  Dish,
  FullSiteData,
  GuestSnap,
  Salsa,
  StripItem,
} from '@/data/site';
import { SpotlightCard } from '@/components/admin/SpotlightCard';
import { ImageField } from '@/components/admin/ImageField';

type EditorTab = 'brand' | 'home' | 'menu' | 'pages' | 'backup';

const EDITOR_TABS: {
  id: EditorTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'brand', label: 'Brand & Store', icon: Settings },
  { id: 'home', label: 'Home Page', icon: Home },
  { id: 'menu', label: 'Menu & Prices', icon: UtensilsCrossed },
  { id: 'pages', label: 'Catering & Visit', icon: MapPin },
  { id: 'backup', label: 'Backup', icon: Download },
];

const inputClass =
  'w-full rounded-xl border border-[#193d2d]/15 bg-white px-3.5 py-2.5 text-[14px] text-[#193d2d] outline-none transition placeholder:text-[#193d2d]/35 focus:border-[#009563] focus:ring-2 focus:ring-[#009563]/15';

const labelClass =
  'block text-[12px] font-semibold uppercase tracking-[0.06em] text-[#193d2d]/75 mb-1.5';

function SectionTitle({
  title,
  subtitle,
  action,
}: {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-start justify-between gap-3 border-b border-[#193d2d]/10 pb-3.5">
      <div>
        <h3 className="font-display text-[21px] leading-tight text-[#193d2d]">{title}</h3>
        {subtitle ? <p className="mt-1 text-[13px] text-[#193d2d]/65">{subtitle}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function SiteContentEditor() {
  const { data, isSyncing, saveData, resetData } = useSiteData();
  const [draft, setDraft] = useState<FullSiteData>(data);
  const [tab, setTab] = useState<EditorTab>('brand');
  const [activeMenuSection, setActiveMenuSection] = useState<string>(
    data.menuPage.sections[0]?.id || 'tacos'
  );
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!dirty) setDraft(data);
  }, [data, dirty]);

  const updateDraft = (updater: (prev: FullSiteData) => FullSiteData) => {
    setDirty(true);
    setDraft((prev) => updater(prev));
  };

  const handleSave = async () => {
    setSaving(true);
    setNotice(null);
    const res = await saveData(draft);
    setSaving(false);
    if (res.ok) {
      setDirty(false);
      setNotice({ type: 'ok', text: 'Website changes saved and published.' });
    } else {
      setNotice({
        type: 'err',
        text: res.error || 'Could not publish changes remotely.',
      });
    }
  };

  const handleReset = async () => {
    if (!window.confirm('Restore all text, prices, and photos back to default?')) return;
    setSaving(true);
    await resetData();
    setDirty(false);
    setSaving(false);
    setNotice({ type: 'ok', text: 'All content restored to starter defaults.' });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `chispa-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as FullSiteData;
      if (!parsed || typeof parsed !== 'object' || !parsed.brand || !parsed.home) {
        setNotice({ type: 'err', text: 'Invalid backup file format.' });
        return;
      }
      setDraft(parsed);
      setDirty(true);
      setNotice({ type: 'ok', text: 'Backup loaded. Click Save Changes to publish.' });
    } catch {
      setNotice({ type: 'err', text: 'Could not read JSON backup file.' });
    } finally {
      if (importRef.current) importRef.current.value = '';
    }
  };

  const currentMenuIdx = Math.max(
    0,
    draft.menuPage.sections.findIndex((s) => s.id === activeMenuSection)
  );
  const currentSection = draft.menuPage.sections[currentMenuIdx] || draft.menuPage.sections[0];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[#193d2d]/12 bg-[#fffdf8] p-4 shadow-sm">
        <div className="overflow-x-auto pb-1">
          <nav
            aria-label="Content sections"
            className="inline-flex w-max shrink-0 items-center gap-1 rounded-full border border-[#193d2d]/10 bg-[#fff6e9] p-1"
          >
            {EDITOR_TABS.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#193d2d]/75 hover:text-[#193d2d]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="editor-subtab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#193d2d]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={handleSave}
          disabled={saving || isSyncing}
          className="inline-flex items-center gap-2 rounded-full bg-[#009563] px-5 py-2 text-[13px] font-semibold text-white shadow-sm transition hover:bg-[#007d53] disabled:opacity-60"
        >
          <Save className="h-3.5 w-3.5" />
          <span>{saving ? 'Saving...' : dirty ? 'Save Changes' : 'Saved'}</span>
        </button>
      </div>

      {notice && (
        <div
          className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-[13px] font-medium ${
            notice.type === 'ok'
              ? 'border-[#009563]/25 bg-[#009563]/10 text-[#0d593e]'
              : 'border-[#e30e36]/25 bg-[#e30e36]/10 text-[#9c0925]'
          }`}
        >
          <span>{notice.text}</span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="text-xs font-semibold underline opacity-75 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {tab === 'brand' && (
        <div className="grid gap-6 l:grid-cols-2">
          <SpotlightCard>
            <SectionTitle
              title="Restaurant Identity"
              subtitle="Shown in header wordmark, browser tab, hero, and footer."
            />
            <div className="space-y-4">
              <div className="grid gap-4 m:grid-cols-2">
                <div>
                  <label className={labelClass}>Restaurant Name</label>
                  <input
                    className={inputClass}
                    value={draft.brand.name}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, name: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Owner / Founder Name</label>
                  <input
                    className={inputClass}
                    value={draft.brand.founder}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, founder: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Site Browser Title</label>
                <input
                  className={inputClass}
                  value={draft.brand.title}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, title: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Tagline</label>
                <input
                  className={inputClass}
                  value={draft.brand.tagline}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, tagline: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Short Description</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={draft.brand.description}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, description: e.target.value },
                    }))
                  }
                />
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard>
            <SectionTitle
              title="Contact & Address"
              subtitle="Used across order modal, footer, and Visit Us page."
            />
            <div className="space-y-4">
              <div className="grid gap-4 m:grid-cols-2">
                <div>
                  <label className={labelClass}>Phone (Dial Link)</label>
                  <input
                    className={inputClass}
                    value={draft.brand.phone}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, phone: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Phone (Display Text)</label>
                  <input
                    className={inputClass}
                    value={draft.brand.phoneDisplay}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, phoneDisplay: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
              <div className="grid gap-4 m:grid-cols-2">
                <div>
                  <label className={labelClass}>Email Address</label>
                  <input
                    className={inputClass}
                    value={draft.brand.email}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, email: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Footer Ticket Number</label>
                  <input
                    className={inputClass}
                    value={draft.brand.ticketNumber}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, ticketNumber: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
              <div className="grid gap-4 m:grid-cols-3">
                <div className="m:col-span-2">
                  <label className={labelClass}>Street Address</label>
                  <input
                    className={inputClass}
                    value={draft.brand.address.street}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: {
                          ...p.brand,
                          address: { ...p.brand.address, street: e.target.value },
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Postal Code</label>
                  <input
                    className={inputClass}
                    value={draft.brand.address.postalCode}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: {
                          ...p.brand,
                          address: { ...p.brand.address, postalCode: e.target.value },
                        },
                      }))
                    }
                  />
                </div>
              </div>
              <div className="grid gap-4 m:grid-cols-2">
                <div>
                  <label className={labelClass}>City</label>
                  <input
                    className={inputClass}
                    value={draft.brand.address.city}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: {
                          ...p.brand,
                          address: { ...p.brand.address, city: e.target.value },
                        },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Country</label>
                  <input
                    className={inputClass}
                    value={draft.brand.address.country}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: {
                          ...p.brand,
                          address: { ...p.brand.address, country: e.target.value },
                        },
                      }))
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Google Maps Link</label>
                <input
                  className={inputClass}
                  value={draft.brand.googleMapsUrl}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, googleMapsUrl: e.target.value },
                    }))
                  }
                />
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard>
            <SectionTitle
              title="Navigation & Footer Copy"
              subtitle="Top bar links, order button copy, and footer credits."
            />
            <div className="space-y-4">
              <div className="grid gap-3 m:grid-cols-2">
                <div>
                  <label className={labelClass}>Menu Link</label>
                  <input
                    className={inputClass}
                    value={draft.brand.navMenuLabel}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, navMenuLabel: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Catering Link</label>
                  <input
                    className={inputClass}
                    value={draft.brand.navCateringLabel}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, navCateringLabel: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Visit Link</label>
                  <input
                    className={inputClass}
                    value={draft.brand.navVisitLabel}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, navVisitLabel: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Order Button</label>
                  <input
                    className={inputClass}
                    value={draft.brand.orderButtonText}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        brand: { ...p.brand, orderButtonText: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
              <div>
                <label className={labelClass}>Footer Greeting</label>
                <input
                  className={inputClass}
                  value={draft.brand.footerGreeting}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, footerGreeting: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Footer Copyright</label>
                <input
                  className={inputClass}
                  value={draft.brand.footerCopyright}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, footerCopyright: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Curator Line</label>
                <input
                  className={inputClass}
                  value={draft.brand.footerCuratorLine}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, footerCuratorLine: e.target.value },
                    }))
                  }
                />
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard>
            <SectionTitle
              title="Opening Hours & Brand Artwork"
              subtitle="Hours schedule and decorative footer/transition photos."
            />
            <div className="space-y-4">
              <div>
                <label className={labelClass}>Summary Line</label>
                <input
                  className={inputClass}
                  value={draft.brand.hoursSummary}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      brand: { ...p.brand, hoursSummary: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="space-y-2.5">
                <span className={labelClass}>Schedule Rows</span>
                {draft.brand.hours.map((row, idx) => (
                  <div
                    key={idx}
                    className="grid gap-2.5 rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/55 p-3 m:grid-cols-2"
                  >
                    <input
                      className={inputClass}
                      value={row.days}
                      onChange={(e) =>
                        updateDraft((p) => {
                          const next = [...p.brand.hours];
                          next[idx] = { ...next[idx], days: e.target.value };
                          return { ...p, brand: { ...p.brand, hours: next } };
                        })
                      }
                    />
                    <input
                      className={inputClass}
                      value={row.time}
                      onChange={(e) =>
                        updateDraft((p) => {
                          const next = [...p.brand.hours];
                          next[idx] = { ...next[idx], time: e.target.value };
                          return { ...p, brand: { ...p.brand, hours: next } };
                        })
                      }
                    />
                  </div>
                ))}
              </div>
              <ImageField
                label="Footer Basket Photo"
                value={draft.brand.footerBasketImage}
                onChange={(v) =>
                  updateDraft((p) => ({
                    ...p,
                    brand: { ...p.brand, footerBasketImage: v },
                  }))
                }
              />
              <ImageField
                label="Footer Lime Sticker"
                value={draft.brand.footerLimeImage}
                onChange={(v) =>
                  updateDraft((p) => ({
                    ...p,
                    brand: { ...p.brand, footerLimeImage: v },
                  }))
                }
              />
              <ImageField
                label="Transition Bottle Image"
                value={draft.brand.bottleImage}
                onChange={(v) =>
                  updateDraft((p) => ({
                    ...p,
                    brand: { ...p.brand, bottleImage: v },
                  }))
                }
              />
            </div>
          </SpotlightCard>
        </div>
      )}

      {tab === 'home' && (
        <div className="space-y-6">
          <div className="grid gap-6 l:grid-cols-2">
            <SpotlightCard>
              <SectionTitle
                title="Hero Banner"
                subtitle="Hero copy, green stamp badges, and plate imagery."
              />
              <div className="space-y-4">
                <div>
                  <label className={labelClass}>Lead Copy</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={draft.home.heroLead}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        home: { ...p.home, heroLead: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="grid gap-3 m:grid-cols-2">
                  <div>
                    <label className={labelClass}>Hero CTA Button</label>
                    <input
                      className={inputClass}
                      value={draft.home.heroCtaText}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, heroCtaText: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Stamp Badge 1</label>
                    <input
                      className={inputClass}
                      value={draft.home.heroBadge1}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, heroBadge1: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-3 m:grid-cols-3">
                  <div>
                    <label className={labelClass}>Stamp 2 Line 1</label>
                    <input
                      className={inputClass}
                      value={draft.home.heroBadge2Line1}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, heroBadge2Line1: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Stamp 2 Line 2</label>
                    <input
                      className={inputClass}
                      value={draft.home.heroBadge2Line2}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, heroBadge2Line2: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Stamp 2 Line 3</label>
                    <input
                      className={inputClass}
                      value={draft.home.heroBadge2Line3}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, heroBadge2Line3: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <ImageField
                  label="Hero Center Plate"
                  value={draft.home.heroPlateImage}
                  onChange={(v) =>
                    updateDraft((p) => ({
                      ...p,
                      home: { ...p.home, heroPlateImage: v },
                    }))
                  }
                />
                <ImageField
                  label="Hero Floating Lime (Left)"
                  value={draft.home.heroLime1Image}
                  onChange={(v) =>
                    updateDraft((p) => ({
                      ...p,
                      home: { ...p.home, heroLime1Image: v },
                    }))
                  }
                />
                <ImageField
                  label="Hero Floating Lime (Right)"
                  value={draft.home.heroLime2Image}
                  onChange={(v) =>
                    updateDraft((p) => ({
                      ...p,
                      home: { ...p.home, heroLime2Image: v },
                    }))
                  }
                />
              </div>
            </SpotlightCard>

            <SpotlightCard>
              <SectionTitle
                title="Bite, Favourites & Wall"
                subtitle="Full-bleed bite video/poster and section titles."
              />
              <div className="space-y-4">
                <div className="grid gap-3 m:grid-cols-2">
                  <div>
                    <label className={labelClass}>Bite Word</label>
                    <input
                      className={inputClass}
                      value={draft.home.biteWord}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, biteWord: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Bite Badge</label>
                    <input
                      className={inputClass}
                      value={draft.home.biteBadge}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, biteBadge: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <ImageField
                  label="Bite Poster Image"
                  value={draft.home.bitePosterImage}
                  onChange={(v) =>
                    updateDraft((p) => ({
                      ...p,
                      home: { ...p.home, bitePosterImage: v },
                    }))
                  }
                />
                <div>
                  <label className={labelClass}>Bite Video URL</label>
                  <input
                    className={inputClass}
                    value={draft.home.biteVideoUrl}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        home: { ...p.home, biteVideoUrl: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="grid gap-3 pt-2 m:grid-cols-2">
                  <div>
                    <label className={labelClass}>Favourites Heading</label>
                    <input
                      className={inputClass}
                      value={draft.home.favouritesTitle}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, favouritesTitle: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Favourites CTA</label>
                    <input
                      className={inputClass}
                      value={draft.home.favouritesCtaText}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, favouritesCtaText: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <div className="grid gap-3 m:grid-cols-2">
                  <div>
                    <label className={labelClass}>Wall Title</label>
                    <input
                      className={inputClass}
                      value={draft.home.wallTitle}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, wallTitle: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Wall Subtitle</label>
                    <input
                      className={inputClass}
                      value={draft.home.wallSubtitle}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          home: { ...p.home, wallSubtitle: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </div>

          <SpotlightCard>
            <SectionTitle
              title="Day in the Kitchen (4 Timeline Stages)"
              subtitle="Times, titles, hex colors, and paired photography."
            />
            <div className="grid gap-5 m:grid-cols-2">
              {draft.home.dayStages.map((stage, idx) => (
                <div
                  key={idx}
                  className="space-y-3 rounded-2xl border border-[#193d2d]/12 bg-[#fff6e9]/55 p-4"
                >
                  <div className="grid gap-3 m:grid-cols-2">
                    <div>
                      <label className={labelClass}>Time Pill</label>
                      <input
                        className={inputClass}
                        value={stage.time}
                        onChange={(e) =>
                          updateDraft((p) => {
                            const next = [...p.home.dayStages];
                            next[idx] = { ...next[idx], time: e.target.value };
                            return { ...p, home: { ...p.home, dayStages: next } };
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Stage Title</label>
                      <input
                        className={inputClass}
                        value={stage.title}
                        onChange={(e) =>
                          updateDraft((p) => {
                            const next = [...p.home.dayStages];
                            next[idx] = { ...next[idx], title: e.target.value };
                            return { ...p, home: { ...p.home, dayStages: next } };
                          })
                        }
                      />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Story Line</label>
                    <input
                      className={inputClass}
                      value={stage.line}
                      onChange={(e) =>
                        updateDraft((p) => {
                          const next = [...p.home.dayStages];
                          next[idx] = { ...next[idx], line: e.target.value };
                          return { ...p, home: { ...p.home, dayStages: next } };
                        })
                      }
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className={labelClass}>Card Color</label>
                      <input
                        className={inputClass}
                        value={stage.wall}
                        onChange={(e) =>
                          updateDraft((p) => {
                            const next = [...p.home.dayStages];
                            next[idx] = { ...next[idx], wall: e.target.value };
                            return { ...p, home: { ...p.home, dayStages: next } };
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Time Pill</label>
                      <input
                        className={inputClass}
                        value={stage.timeColor}
                        onChange={(e) =>
                          updateDraft((p) => {
                            const next = [...p.home.dayStages];
                            next[idx] = { ...next[idx], timeColor: e.target.value };
                            return { ...p, home: { ...p.home, dayStages: next } };
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Ink Color</label>
                      <input
                        className={inputClass}
                        value={stage.ink}
                        onChange={(e) =>
                          updateDraft((p) => {
                            const next = [...p.home.dayStages];
                            next[idx] = { ...next[idx], ink: e.target.value };
                            return { ...p, home: { ...p.home, dayStages: next } };
                          })
                        }
                      />
                    </div>
                  </div>
                  {stage.photos.map((ph, pIdx) => (
                    <ImageField
                      key={pIdx}
                      label={`Stage Photo ${pIdx + 1}`}
                      value={ph.src}
                      onChange={(v) =>
                        updateDraft((p) => {
                          const nextStages = [...p.home.dayStages];
                          const nextPhotos = [...nextStages[idx].photos];
                          nextPhotos[pIdx] = { ...nextPhotos[pIdx], src: v };
                          nextStages[idx] = { ...nextStages[idx], photos: nextPhotos };
                          return { ...p, home: { ...p.home, dayStages: nextStages } };
                        })
                      }
                    />
                  ))}
                </div>
              ))}
            </div>
          </SpotlightCard>

          <SpotlightCard>
            <SectionTitle
              title="On The Menu & End Tape Strips"
              subtitle="Words and inline photos for the scrolling home marquee."
            />
            <div className="space-y-6">
              {(['onTheMenuTop', 'onTheMenuBottom', 'endTapeItems'] as const).map((field) => {
                const list = draft.home[field];
                const heading =
                  field === 'onTheMenuTop'
                    ? 'On The Menu — Top Strip'
                    : field === 'onTheMenuBottom'
                      ? 'On The Menu — Bottom Strip'
                      : 'End Tape — Bottom Ribbon';
                return (
                  <div key={field} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className={labelClass}>{heading}</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDraft((p) => ({
                            ...p,
                            home: {
                              ...p.home,
                              [field]: [
                                ...p.home[field],
                                {
                                  word: 'Tacos',
                                  photo: '/media/taco.3a790vj_zh7qg.webp',
                                } as StripItem,
                              ],
                            },
                          }))
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[#193d2d]/15 bg-white px-3 py-1 text-[12px] font-semibold text-[#193d2d]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add Item</span>
                      </button>
                    </div>
                    <div className="grid gap-3 m:grid-cols-2">
                      {list.map((item, idx) => (
                        <div
                          key={idx}
                          className="space-y-2.5 rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/50 p-3"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              className={inputClass}
                              value={item.word}
                              onChange={(e) =>
                                updateDraft((p) => {
                                  const next = [...p.home[field]];
                                  next[idx] = { ...next[idx], word: e.target.value };
                                  return { ...p, home: { ...p.home, [field]: next } };
                                })
                              }
                            />
                            <button
                              type="button"
                              onClick={() =>
                                updateDraft((p) => ({
                                  ...p,
                                  home: {
                                    ...p.home,
                                    [field]: p.home[field].filter((_, i) => i !== idx),
                                  },
                                }))
                              }
                              className="rounded-xl p-2 text-[#e30e36] hover:bg-[#e30e36]/10"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <ImageField
                            label="Inline Photo"
                            value={item.photo}
                            onChange={(v) =>
                              updateDraft((p) => {
                                const next = [...p.home[field]];
                                next[idx] = { ...next[idx], photo: v };
                                return { ...p, home: { ...p.home, [field]: next } };
                              })
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </SpotlightCard>

          <SpotlightCard>
            <SectionTitle
              title="Wall of Tacos Guest Snaps"
              subtitle="Polaroid cards and guest quotes shown on the home page."
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((p) => ({
                      ...p,
                      home: {
                        ...p.home,
                        wallSnaps: [
                          ...p.home.wallSnaps,
                          {
                            photo: '/media/friends.02ikua4473uk6.webp',
                            alt: 'Guests at the counter',
                            quote: 'Fresh tortillas and cold hibiscus every single time.',
                            who: 'Regular Guest',
                          } as GuestSnap,
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#193d2d] px-3.5 py-1.5 text-[12px] font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Snap</span>
                </button>
              }
            />
            <div className="grid gap-4 m:grid-cols-2">
              {draft.home.wallSnaps.map((snap, idx) => (
                <div
                  key={idx}
                  className="space-y-3 rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/55 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[12px] font-bold uppercase tracking-wider text-[#193d2d]/60">
                      Snap {idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((p) => ({
                          ...p,
                          home: {
                            ...p.home,
                            wallSnaps: p.home.wallSnaps.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      className="rounded-lg p-1.5 text-[#e30e36] hover:bg-[#e30e36]/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <input
                    className={inputClass}
                    value={snap.who}
                    onChange={(e) =>
                      updateDraft((p) => {
                        const next = [...p.home.wallSnaps];
                        next[idx] = { ...next[idx], who: e.target.value };
                        return { ...p, home: { ...p.home, wallSnaps: next } };
                      })
                    }
                  />
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={snap.quote}
                    onChange={(e) =>
                      updateDraft((p) => {
                        const next = [...p.home.wallSnaps];
                        next[idx] = { ...next[idx], quote: e.target.value };
                        return { ...p, home: { ...p.home, wallSnaps: next } };
                      })
                    }
                  />
                  <ImageField
                    label="Polaroid Photo"
                    value={snap.photo}
                    onChange={(v) =>
                      updateDraft((p) => {
                        const next = [...p.home.wallSnaps];
                        next[idx] = { ...next[idx], photo: v };
                        return { ...p, home: { ...p.home, wallSnaps: next } };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      )}

      {tab === 'menu' && (
        <div className="space-y-6">
          <SpotlightCard>
            <SectionTitle
              title="Menu Page Copy & Photos"
              subtitle="Hero banner copy, table spread photo, and drinks badge."
            />
            <div className="grid gap-4 m:grid-cols-2">
              <div>
                <label className={labelClass}>Menu Hero Title</label>
                <input
                  className={inputClass}
                  value={draft.menuPage.heroTitle}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      menuPage: { ...p.menuPage, heroTitle: e.target.value },
                    }))
                  }
                />
              </div>
              <div>
                <label className={labelClass}>Drinks Sticker Badge</label>
                <input
                  className={inputClass}
                  value={draft.menuPage.drinksBadge}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      menuPage: { ...p.menuPage, drinksBadge: e.target.value },
                    }))
                  }
                />
              </div>
              <div className="m:col-span-2">
                <label className={labelClass}>Menu Hero Subtitle</label>
                <textarea
                  rows={2}
                  className={inputClass}
                  value={draft.menuPage.heroSubtitle}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      menuPage: { ...p.menuPage, heroSubtitle: e.target.value },
                    }))
                  }
                />
              </div>
              <ImageField
                label="Hero Photo Left"
                value={draft.menuPage.heroPhoto1}
                onChange={(v) =>
                  updateDraft((p) => ({
                    ...p,
                    menuPage: { ...p.menuPage, heroPhoto1: v },
                  }))
                }
              />
              <ImageField
                label="Hero Photo Right"
                value={draft.menuPage.heroPhoto2}
                onChange={(v) =>
                  updateDraft((p) => ({
                    ...p,
                    menuPage: { ...p.menuPage, heroPhoto2: v },
                  }))
                }
              />
              <ImageField
                label="Mesa Feature Photo"
                value={draft.menuPage.mesaPhoto}
                onChange={(v) =>
                  updateDraft((p) => ({
                    ...p,
                    menuPage: { ...p.menuPage, mesaPhoto: v },
                  }))
                }
              />
              <div>
                <label className={labelClass}>Mesa Photo Caption</label>
                <input
                  className={inputClass}
                  value={draft.menuPage.mesaCaption}
                  onChange={(e) =>
                    updateDraft((p) => ({
                      ...p,
                      menuPage: { ...p.menuPage, mesaCaption: e.target.value },
                    }))
                  }
                />
              </div>
            </div>
          </SpotlightCard>

          <SpotlightCard>
            <SectionTitle
              title="Dishes & Prices"
              subtitle="Edit prices directly in BDT. Home Favourites also show on the front page."
              action={
                currentSection && (
                  <button
                    type="button"
                    onClick={() =>
                      updateDraft((p) => {
                        const sections = [...p.menuPage.sections];
                        const s = sections[currentMenuIdx];
                        const newDish: Dish = {
                          name: 'New Dish',
                          note: 'Fresh house-made ingredients.',
                          price: 4.5,
                          heat: 1,
                          tone: s.wall,
                          photo: '/media/taco.3a790vj_zh7qg.webp',
                          diet: ['gf'],
                        };
                        sections[currentMenuIdx] = {
                          ...s,
                          dishes: [...s.dishes, newDish],
                        };
                        return { ...p, menuPage: { ...p.menuPage, sections } };
                      })
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#009563] px-4 py-2 text-[12px] font-semibold text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Dish</span>
                  </button>
                )
              }
            />

            <div className="mb-5 flex flex-wrap items-center gap-2">
              {draft.menuPage.sections.map((sec) => {
                const selected = sec.id === currentSection?.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setActiveMenuSection(sec.id)}
                    className={`rounded-full px-4 py-1.5 text-[13px] font-semibold transition ${
                      selected
                        ? 'bg-[#193d2d] text-white'
                        : 'border border-[#193d2d]/15 bg-white text-[#193d2d]'
                    }`}
                  >
                    {sec.title} ({sec.dishes.length})
                  </button>
                );
              })}
            </div>

            {currentSection && (
              <div className="grid gap-4 m:grid-cols-2">
                {currentSection.dishes.map((dish, dIdx) => {
                  const bdt = Math.round(dish.price * 100);
                  const isFav = draft.menuPage.favouriteNames.includes(dish.name);
                  const diets = dish.diet || [];
                  return (
                    <div
                      key={dIdx}
                      className="space-y-3 rounded-2xl border border-[#193d2d]/12 bg-white p-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <input
                          className={`${inputClass} font-display text-[17px]`}
                          value={dish.name}
                          onChange={(e) => {
                            const oldName = dish.name;
                            const nextName = e.target.value;
                            updateDraft((p) => {
                              const sections = [...p.menuPage.sections];
                              const dishes = [...sections[currentMenuIdx].dishes];
                              dishes[dIdx] = { ...dishes[dIdx], name: nextName };
                              sections[currentMenuIdx] = {
                                ...sections[currentMenuIdx],
                                dishes,
                              };
                              const favs = p.menuPage.favouriteNames.map((fn) =>
                                fn === oldName ? nextName : fn
                              );
                              return {
                                ...p,
                                menuPage: {
                                  ...p.menuPage,
                                  sections,
                                  favouriteNames: favs,
                                },
                              };
                            });
                          }}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => {
                              const sections = [...p.menuPage.sections];
                              sections[currentMenuIdx] = {
                                ...sections[currentMenuIdx],
                                dishes: sections[currentMenuIdx].dishes.filter(
                                  (_, i) => i !== dIdx
                                ),
                              };
                              return { ...p, menuPage: { ...p.menuPage, sections } };
                            })
                          }
                          className="rounded-xl p-2 text-[#e30e36] hover:bg-[#e30e36]/10"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <textarea
                        rows={2}
                        className={inputClass}
                        value={dish.note}
                        onChange={(e) =>
                          updateDraft((p) => {
                            const sections = [...p.menuPage.sections];
                            const dishes = [...sections[currentMenuIdx].dishes];
                            dishes[dIdx] = { ...dishes[dIdx], note: e.target.value };
                            sections[currentMenuIdx] = {
                              ...sections[currentMenuIdx],
                              dishes,
                            };
                            return { ...p, menuPage: { ...p.menuPage, sections } };
                          })
                        }
                      />

                      <div className="grid grid-cols-3 gap-2.5">
                        <div>
                          <label className={labelClass}>Price (BDT)</label>
                          <input
                            type="number"
                            min={0}
                            step={10}
                            className={inputClass}
                            value={bdt}
                            onChange={(e) => {
                              const num = Number(e.target.value || 0);
                              updateDraft((p) => {
                                const sections = [...p.menuPage.sections];
                                const dishes = [...sections[currentMenuIdx].dishes];
                                dishes[dIdx] = { ...dishes[dIdx], price: num / 100 };
                                sections[currentMenuIdx] = {
                                  ...sections[currentMenuIdx],
                                  dishes,
                                };
                                return { ...p, menuPage: { ...p.menuPage, sections } };
                              });
                            }}
                          />
                        </div>
                        <div>
                          <label className={labelClass}>Heat</label>
                          <select
                            className={inputClass}
                            value={dish.heat}
                            onChange={(e) =>
                              updateDraft((p) => {
                                const sections = [...p.menuPage.sections];
                                const dishes = [...sections[currentMenuIdx].dishes];
                                dishes[dIdx] = {
                                  ...dishes[dIdx],
                                  heat: Number(e.target.value),
                                };
                                sections[currentMenuIdx] = {
                                  ...sections[currentMenuIdx],
                                  dishes,
                                };
                                return { ...p, menuPage: { ...p.menuPage, sections } };
                              })
                            }
                          >
                            <option value={0}>0 (Mild)</option>
                            <option value={1}>1 (Warm)</option>
                            <option value={2}>2 (Spicy)</option>
                            <option value={3}>3 (Hot)</option>
                          </select>
                        </div>
                        <div>
                          <label className={labelClass}>Tone</label>
                          <select
                            className={inputClass}
                            value={dish.tone}
                            onChange={(e) =>
                              updateDraft((p) => {
                                const sections = [...p.menuPage.sections];
                                const dishes = [...sections[currentMenuIdx].dishes];
                                dishes[dIdx] = {
                                  ...dishes[dIdx],
                                  tone: e.target.value as Dish['tone'],
                                };
                                sections[currentMenuIdx] = {
                                  ...sections[currentMenuIdx],
                                  dishes,
                                };
                                return { ...p, menuPage: { ...p.menuPage, sections } };
                              })
                            }
                          >
                            <option value="maiz">Maiz</option>
                            <option value="verde">Verde</option>
                            <option value="rosa">Rosa</option>
                            <option value="chile">Chile</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-1.5">
                          {(['v', 'vg', 'gf'] as const).map((tag) => {
                            const on = diets.includes(tag);
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={() =>
                                  updateDraft((p) => {
                                    const sections = [...p.menuPage.sections];
                                    const dishes = [...sections[currentMenuIdx].dishes];
                                    const cur = dishes[dIdx].diet || [];
                                    const nextDiet = cur.includes(tag)
                                      ? cur.filter((x) => x !== tag)
                                      : [...cur, tag];
                                    dishes[dIdx] = { ...dishes[dIdx], diet: nextDiet };
                                    sections[currentMenuIdx] = {
                                      ...sections[currentMenuIdx],
                                      dishes,
                                    };
                                    return { ...p, menuPage: { ...p.menuPage, sections } };
                                  })
                                }
                                className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase ${
                                  on
                                    ? 'bg-[#193d2d] text-[#fccb3b]'
                                    : 'border border-[#193d2d]/15 text-[#193d2d]/60'
                                }`}
                              >
                                {tag}
                              </button>
                            );
                          })}
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            updateDraft((p) => {
                              const favs = p.menuPage.favouriteNames;
                              const nextFavs = favs.includes(dish.name)
                                ? favs.filter((n) => n !== dish.name)
                                : [...favs, dish.name];
                              return {
                                ...p,
                                menuPage: { ...p.menuPage, favouriteNames: nextFavs },
                              };
                            })
                          }
                          className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold ${
                            isFav
                              ? 'bg-[#009563] text-white'
                              : 'border border-[#193d2d]/15 text-[#193d2d]/70'
                          }`}
                        >
                          {isFav && <Check className="h-3 w-3" />}
                          <span>Home Favourite</span>
                        </button>
                      </div>

                      <ImageField
                        label="Dish Photo"
                        value={dish.photo || ''}
                        onChange={(v) =>
                          updateDraft((p) => {
                            const sections = [...p.menuPage.sections];
                            const dishes = [...sections[currentMenuIdx].dishes];
                            dishes[dIdx] = { ...dishes[dIdx], photo: v };
                            sections[currentMenuIdx] = {
                              ...sections[currentMenuIdx],
                              dishes,
                            };
                            return { ...p, menuPage: { ...p.menuPage, sections } };
                          })
                        }
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </SpotlightCard>

          <SpotlightCard>
            <SectionTitle
              title="Salsa Bar Lineup"
              subtitle="Fresh salsas shown in the Menu page sidebar."
              action={
                <button
                  type="button"
                  onClick={() =>
                    updateDraft((p) => ({
                      ...p,
                      menuPage: {
                        ...p.menuPage,
                        salsaBarItems: [
                          ...p.menuPage.salsaBarItems,
                          { name: 'House Salsa', heat: 1, note: 'Fresh blended tomatoes and herbs.' } as Salsa,
                        ],
                      },
                    }))
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-[#193d2d] px-3.5 py-1.5 text-[12px] font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>Add Salsa</span>
                </button>
              }
            />
            <div className="grid gap-3 m:grid-cols-2">
              {draft.menuPage.salsaBarItems.map((salsa, idx) => (
                <div
                  key={idx}
                  className="space-y-2 rounded-2xl border border-[#193d2d]/10 bg-[#fff6e9]/55 p-3.5"
                >
                  <div className="flex items-center gap-2">
                    <input
                      className={inputClass}
                      value={salsa.name}
                      onChange={(e) =>
                        updateDraft((p) => {
                          const next = [...p.menuPage.salsaBarItems];
                          next[idx] = { ...next[idx], name: e.target.value };
                          return { ...p, menuPage: { ...p.menuPage, salsaBarItems: next } };
                        })
                      }
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateDraft((p) => ({
                          ...p,
                          menuPage: {
                            ...p.menuPage,
                            salsaBarItems: p.menuPage.salsaBarItems.filter((_, i) => i !== idx),
                          },
                        }))
                      }
                      className="rounded-xl p-2 text-[#e30e36] hover:bg-[#e30e36]/10"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <input
                    className={inputClass}
                    value={salsa.note || ''}
                    onChange={(e) =>
                      updateDraft((p) => {
                        const next = [...p.menuPage.salsaBarItems];
                        next[idx] = { ...next[idx], note: e.target.value };
                        return { ...p, menuPage: { ...p.menuPage, salsaBarItems: next } };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      )}

      {tab === 'pages' && (
        <div className="space-y-6">
          <div className="grid gap-6 l:grid-cols-2">
            <SpotlightCard>
              <SectionTitle
                title="Catering Page"
                subtitle="Hero banner, enquiry copy, and event photography."
              />
              <div className="space-y-4">
                <div className="grid gap-3 m:grid-cols-2">
                  <div>
                    <label className={labelClass}>Hero Title</label>
                    <input
                      className={inputClass}
                      value={draft.cateringPage.heroTitle}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          cateringPage: { ...p.cateringPage, heroTitle: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Hero CTA Text</label>
                    <input
                      className={inputClass}
                      value={draft.cateringPage.heroCtaText}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          cateringPage: { ...p.cateringPage, heroCtaText: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Hero Subtitle</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={draft.cateringPage.heroSubtitle}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        cateringPage: { ...p.cateringPage, heroSubtitle: e.target.value },
                      }))
                    }
                  />
                </div>
                <ImageField
                  label="Catering Hero Photo"
                  value={draft.cateringPage.heroPhoto}
                  onChange={(v) =>
                    updateDraft((p) => ({
                      ...p,
                      cateringPage: { ...p.cateringPage, heroPhoto: v },
                    }))
                  }
                />
                <ImageField
                  label="Enquiry Form Photo"
                  value={draft.cateringPage.enquirePhoto}
                  onChange={(v) =>
                    updateDraft((p) => ({
                      ...p,
                      cateringPage: { ...p.cateringPage, enquirePhoto: v },
                    }))
                  }
                />
              </div>
            </SpotlightCard>

            <SpotlightCard>
              <SectionTitle
                title="Visit Us Page"
                subtitle="Window photo, directions button, and busy chart."
              />
              <div className="space-y-4">
                <div className="grid gap-3 m:grid-cols-2">
                  <div>
                    <label className={labelClass}>Hero Title</label>
                    <input
                      className={inputClass}
                      value={draft.visitPage.heroTitle}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          visitPage: { ...p.visitPage, heroTitle: e.target.value },
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Directions Button</label>
                    <input
                      className={inputClass}
                      value={draft.visitPage.directionsBtnText}
                      onChange={(e) =>
                        updateDraft((p) => ({
                          ...p,
                          visitPage: { ...p.visitPage, directionsBtnText: e.target.value },
                        }))
                      }
                    />
                  </div>
                </div>
                <ImageField
                  label="Visit Hero Photo"
                  value={draft.visitPage.heroPhoto}
                  onChange={(v) =>
                    updateDraft((p) => ({
                      ...p,
                      visitPage: { ...p.visitPage, heroPhoto: v },
                    }))
                  }
                />
                <div>
                  <label className={labelClass}>Visit Hero Caption</label>
                  <input
                    className={inputClass}
                    value={draft.visitPage.heroCaption}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        visitPage: { ...p.visitPage, heroCaption: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelClass}>Busy Chart Intro</label>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={draft.visitPage.busyIntro}
                    onChange={(e) =>
                      updateDraft((p) => ({
                        ...p,
                        visitPage: { ...p.visitPage, busyIntro: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
            </SpotlightCard>
          </div>

          <SpotlightCard>
            <SectionTitle
              title="Catering Packages"
              subtitle="Three event packages with BDT per-guest pricing."
            />
            <div className="grid gap-4 m:grid-cols-3">
              {draft.cateringPage.packages.map((pkg, idx) => (
                <div
                  key={idx}
                  className="space-y-3 rounded-2xl border border-[#193d2d]/12 bg-[#fff6e9]/55 p-4"
                >
                  <input
                    className={`${inputClass} font-display text-[17px]`}
                    value={pkg.name}
                    onChange={(e) =>
                      updateDraft((p) => {
                        const next = [...p.cateringPage.packages];
                        next[idx] = { ...next[idx], name: e.target.value };
                        return { ...p, cateringPage: { ...p.cateringPage, packages: next } };
                      })
                    }
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className={labelClass}>BDT / Guest</label>
                      <input
                        type="number"
                        className={inputClass}
                        value={Math.round(pkg.perGuest * 100)}
                        onChange={(e) =>
                          updateDraft((p) => {
                            const next = [...p.cateringPage.packages];
                            next[idx] = {
                              ...next[idx],
                              perGuest: Number(e.target.value || 0) / 100,
                            } as CateringPackage;
                            return { ...p, cateringPage: { ...p.cateringPage, packages: next } };
                          })
                        }
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Min Guests</label>
                      <input
                        type="number"
                        className={inputClass}
                        value={pkg.minGuests}
                        onChange={(e) =>
                          updateDraft((p) => {
                            const next = [...p.cateringPage.packages];
                            next[idx] = {
                              ...next[idx],
                              minGuests: Number(e.target.value || 1),
                            };
                            return { ...p, cateringPage: { ...p.cateringPage, packages: next } };
                          })
                        }
                      />
                    </div>
                  </div>
                  <textarea
                    rows={2}
                    className={inputClass}
                    value={pkg.blurb}
                    onChange={(e) =>
                      updateDraft((p) => {
                        const next = [...p.cateringPage.packages];
                        next[idx] = { ...next[idx], blurb: e.target.value };
                        return { ...p, cateringPage: { ...p.cateringPage, packages: next } };
                      })
                    }
                  />
                </div>
              ))}
            </div>
          </SpotlightCard>
        </div>
      )}

      {tab === 'backup' && (
        <div className="grid gap-6 m:grid-cols-2">
          <SpotlightCard>
            <SectionTitle
              title="Export & Import JSON"
              subtitle="Download a clean backup copy of your restaurant content or restore one."
            />
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-2 rounded-full bg-[#193d2d] px-5 py-2.5 text-[13px] font-semibold text-white hover:bg-[#24543e]"
              >
                <Download className="h-4 w-4" />
                <span>Download JSON Backup</span>
              </button>
              <input
                ref={importRef}
                type="file"
                accept="application/json"
                onChange={handleImport}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => importRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full border border-[#193d2d]/20 bg-white px-5 py-2.5 text-[13px] font-semibold text-[#193d2d]"
              >
                <Upload className="h-4 w-4" />
                <span>Import JSON File</span>
              </button>
            </div>
          </SpotlightCard>

          <SpotlightCard spotlightColor="rgba(227, 14, 54, 0.08)">
            <SectionTitle
              title="Factory Reset"
              subtitle="Restore all text, prices, and photos back to starter defaults."
            />
            <button
              type="button"
              onClick={handleReset}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-full border border-[#e30e36]/30 bg-[#e30e36]/10 px-5 py-2.5 text-[13px] font-semibold text-[#b30a29] hover:bg-[#e30e36] hover:text-white"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Content to Default</span>
            </button>
          </SpotlightCard>
        </div>
      )}
    </div>
  );
}
