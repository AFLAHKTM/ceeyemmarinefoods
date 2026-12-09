import type { Metadata } from 'next';
import { PartnershipPortal } from '@/components/partnership/PartnershipPortal';

export const metadata: Metadata = {
  title: 'Ceeyem Marine Foods | Founder Portal (60-Day Partnership System)',
  description:
    'Founder / CEO workspace for CEEYEM Marine Foods — review daily reports, approve expenses, score partner performance, and record the final partnership decision.',
};

export default function FounderPage() {
  return <PartnershipPortal portalMode="founder" />;
}
