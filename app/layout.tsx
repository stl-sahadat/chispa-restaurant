import type { Metadata, Viewport } from 'next';
import './globals.css';
import { AppShell } from '@/components/AppShell';
import { siteConfig } from '@/data/site';

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
};

export const metadata: Metadata = {
  title: {
    default: siteConfig.title,
    template: '%s',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: 'Md Sahadat Hossain' }],
  creator: 'Md Sahadat Hossain',
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    type: 'website',
    locale: siteConfig.locale,
    siteName: 'Chispa — Curated by Md Sahadat Hossain',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="uH1_wG_variable _768liq_variable">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(!sessionStorage.getItem("chispa-loaded")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.setAttribute("data-loading","")}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-screen overflow-x-clip bg-masa text-tinta selection:bg-verde selection:text-masa antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
