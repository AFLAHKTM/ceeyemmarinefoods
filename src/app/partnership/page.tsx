import type { Metadata } from 'next';
import { PartnershipPortal } from '@/components/partnership/PartnershipPortal';

export const metadata: Metadata = {
  title: 'Ceeyem Marine Foods | 60-Day Partnership Role Decision System',
  description:
    'Structured 60-day business partner evaluation system for CEEYEM Marine Foods — Daily activity, Malappuram retailer CRM, task accountability, financial discipline, and weighted Founder scoring.',
};

export default function PartnershipPage() {
  return <PartnershipPortal />;
}
