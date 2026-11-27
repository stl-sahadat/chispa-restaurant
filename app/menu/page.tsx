import type { Metadata } from 'next';
import MenuClient from './MenuClient';

export const metadata: Metadata = {
  title: 'Menu — Chispa',
  description:
    'Everything made from scratch, from the masa to the margaritas. Al pastor off the trompo, fresh salsas, queso fundido and agave cocktails. Curated by Chef Md Sahadat Hossain.',
};

export default function MenuPage() {
  return <MenuClient />;
}
