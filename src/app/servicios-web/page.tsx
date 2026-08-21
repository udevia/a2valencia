import type { Metadata } from 'next';
import ServiciosWebClient from './ServiciosWebClient';

export const metadata: Metadata = {
  title: 'Servicios de Desarrollo Web | A2 Valencia',
  description: 'Diseño web, e-commerce, aplicaciones web y móviles. Soluciones digitales a medida para tu negocio.',
};

export default function ServiciosWebPage() {
  return <ServiciosWebClient />;
}
