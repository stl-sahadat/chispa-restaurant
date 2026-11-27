import type { Metadata } from 'next';
import CateringClient from './CateringClient';

export const metadata: Metadata = {
  title: 'Catering — Chispa',
  description:
    'Tacos, salsas and the whole taqueria spread, dropped at your door or carved off the trompo in your garden. Overseen by Chef Md Sahadat Hossain.',
};

export default function CateringPage() {
  return <CateringClient />;
}
