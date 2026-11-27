import type { Metadata } from 'next';
import VisitClient from './VisitClient';

export const metadata: Metadata = {
  title: 'Visit — Chispa',
  description:
    'Find us at 1108 E 6th Street, Austin, TX. Walk-ins only, open daily from 11am till late. Founded by Md Sahadat Hossain.',
};

export default function VisitPage() {
  return <VisitClient />;
}
