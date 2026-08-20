'use client';

import { motion } from 'framer-motion';
import {
  BarChart3,
  Globe,
  Layers,
  Package,
  Shield,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Package,
    title: 'Software a2 Oficial',
    description:
      'Administrativo, punto de venta y contabilidad con licencia original y soporte premium directo.',
    accent: 'border-t-a2red/40',
  },
  {
    icon: Globe,
    title: 'E-commerce Nativo',
    description:
      'Tu tienda virtual sincronizada en tiempo real con el inventario de a2 Softway.',
    accent: 'border-t-blue-500/40',
  },
  {
    icon: Layers,
    title: 'Desarrollo a Medida',
    description:
      'Apps móviles, ADT y portales corporativos integrados con tu operación diaria.',
    accent: 'border-t-violet-500/40',
  },
  {
    icon: BarChart3,
    title: 'Reportes en Tiempo Real',
    description:
      'Dashboards y reportes financieros que te dan visibilidad total de tu negocio.',
    accent: 'border-t-emerald-500/40',
  },
  {
    icon: Shield,
    title: 'Seguridad Empresarial',
    description:
      'Respaldos automáticos, control de accesos y cumplimiento fiscal venezolano.',
    accent: 'border-t-amber-500/40',
  },
  {
    icon: Zap,
    title: 'Implementación Rápida',
    description:
      'Desde la instalación hasta la capacitación de tu equipo en tiempo récord.',
    accent: 'border-t-cyan-500/40',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function FeaturesSection() {
  return (
    <section className="page-container py-20">
      <div className="mb-14 text-center">
        <span className="section-badge mb-4">¿Por qué a2 Valencia?</span>
        <h2 className="text-3xl font-black text-white md:text-4xl">
          Todo lo que tu empresa{' '}
          <span className="text-gradient">necesita</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Una plataforma integral para gestionar ventas, inventario y presencia digital.
        </p>
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-80px' }}
        className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {features.map((feat) => (
          <motion.div
            key={feat.title}
            variants={item}
            className={`glass-card glass-card-hover rounded-2xl border-t-2 p-7 ${feat.accent}`}
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
              <feat.icon className="h-5 w-5 text-a2red" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-white">{feat.title}</h3>
            <p className="text-sm leading-relaxed text-muted">{feat.description}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
