import type { Metadata } from 'next';
import SolucionesPropiasClient from './SolucionesPropiasClient';

export const metadata: Metadata = {
  title: 'Nuestros Desarrollos | Software Propio A2 Valencia',
  description: 'Software de condominios, facturación electrónica, recursos humanos e integración de sistemas. Soluciones venezolanas.',
};

export default function SolucionesPropiasPage() {
  return <SolucionesPropiasClient />;
}
