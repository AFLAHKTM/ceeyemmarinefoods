import type { Metadata } from 'next';
import { PartnershipPortal } from '@/components/partnership/PartnershipPortal';

export const metadata: Metadata = {
  title: 'Ceeyem Marine Foods | Partner Portal (60-Day Partnership System)',
  description:
    'Proposed Partner workspace for CEEYEM Marine Foods — submit daily check-ins, update tasks, record shop visits, and track collections.',
};

export default function PartnerPage() {
  return <PartnershipPortal portalMode="partner" />;
}
