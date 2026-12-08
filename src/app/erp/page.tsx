import type { Metadata } from 'next';
import { ErpPortal } from '@/components/erp/ErpPortal';

export const metadata: Metadata = {
  title: 'Sea Yem Marine Foods | Car Retail & Wholesale ERP',
  description:
    'Simple, mobile-friendly roadside car fish retail & wholesale ERP for Sea Yem Marine Foods — Sales, Wholesale Purchases, Income, and Outcome.',
};

export default function ErpPage() {
  return <ErpPortal />;
}
