'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  BarChart3,
  Globe,
  Code2,
  Package,
  Shield,
  Zap,
} from 'lucide-react';

const features = [
  {
    icon: Package,
    title: 'Partner a2 Softway',
    description:
      'Distribuidor oficial. Licenciamiento, implementación, soporte técnico y capacitación para todos los módulos a2.',
    accent: 'border-t-a2red/40',
    link: '/partner-a2',
  },
  {
    icon: Globe,
    title: 'Desarrollo Web',
    description:
      'Sitios corporativos, e-commerce y aplicaciones web a medida con tecnologías modernas y escalables.',
    accent: 'border-t-blue-500/40',
    link: '/servicios-web',
  },
  {
    icon: Code2,
    title: 'Soluciones Propias',
    description:
      'Software desarrollado internamente para condominios, facturación, RH e integración de sistemas.',
    accent: 'border-t-emerald-500/40',
    link: '/soluciones-propias',
  },
  {
    icon: BarChart3,
    title: 'Reportes en Tiempo Real',
    description:
      'Dashboards y reportes financieros que te dan visibilidad total de tu negocio.',
    accent: 'border-t-emerald-500/40',
    link: '/soluciones-propias',
  },
  {
    icon: Shield,
    title: 'Seguridad Empresarial',
    description:
      'Respaldos automáticos, control de accesos y cumplimiento fiscal venezolano.',
    accent: 'border-t-amber-500/40',
    link: '/partner-a2',
  },
  {
    icon: Zap,
    title: 'Implementación Rápida',
    description:
      'Desde la instalación hasta la capacitación de tu equipo en tiempo récord.',
    accent: 'border-t-cyan-500/40',
    link: '/partner-a2',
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
        <span className="section-badge mb-4">¿Por qué A2 Valencia?</span>
        <h2 className="text-3xl font-black text-white md:text-4xl">
          Tres Divisiones,{' '}
          <span className="text-gradient">Una Solución</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Ecosistema tecnológico integral para empresas modernas.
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
          <Link key={feat.title} href={feat.link}>
            <motion.div
              variants={item}
              className={`glass-card glass-card-hover rounded-2xl border-t-2 p-7 ${feat.accent} cursor-pointer transition-transform hover:-translate-y-1`}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5">
                <feat.icon className="h-5 w-5 text-a2red" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">{feat.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{feat.description}</p>
            </motion.div>
          </Link>
        ))}
      </motion.div>
    </section>
  );
}
