import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import PartnerA2Client from './PartnerA2Client';

export const metadata: Metadata = {
  title: 'Partner a2 Softway | A2 Valencia',
  description: 'Distribuidor oficial a2 Softway en Valencia. Ventas, licenciamiento, soporte técnico, instalación y capacitación.',
};

export default function PartnerA2Page() {
  return <PartnerA2Client />;
}
