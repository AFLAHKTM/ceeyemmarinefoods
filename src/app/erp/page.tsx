import type { Metadata } from 'next';
import { ErpPortal } from '@/components/erp/ErpPortal';

export const metadata: Metadata = {
  title: 'Ceeyem Marine Foods | Car Retail & Wholesale ERP',
  description:
    'Simple, mobile-friendly roadside car fish retail & wholesale ERP for Ceeyem Marine Foods — Sales, Wholesale Purchases, Income, and Outcome.',
};

export default function ErpPage() {
  return <ErpPortal />;
}
