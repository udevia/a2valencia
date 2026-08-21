'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Sparkles, Building2, Globe, Code2 } from 'lucide-react';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-16 md:pt-24">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-a2red/10 blur-[120px] animate-pulse-glow" />

      <div className="page-container relative text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 flex justify-center"
        >
          <span className="section-badge">
            <BadgeCheck className="h-3.5 w-3.5" />
            Soluciones Tecnológicas Integrales
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-white md:text-7xl lg:text-8xl"
        >
          Transformamos tu{' '}
          <span className="text-gradient">Negocio</span>
          <br />
          con Tecnología
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
        >
          Partner oficial a2 Softway, desarrollo web profesional y software propio. 
          Todo lo que necesitas en un solo ecosistema tecnológico.
        </motion.p>

        {/* Three Main Divisions */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 md:grid-cols-3"
        >
          {/* Division 1: Partner a2 */}
          <Link href="/partner-a2" className="group glass-card glass-card-hover rounded-2xl border-t-2 border-t-a2red/40 p-6 text-left transition-all hover:-translate-y-1">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-a2red/10 group-hover:bg-a2red/20">
              <Building2 className="h-6 w-6 text-a2red" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-white">Partner a2 Softway</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted">
              Software administrativo oficial con licenciamiento, soporte e implementación.
            </p>
            <span className="inline-flex items-center text-sm font-semibold text-a2red group-hover:text-a2red/80">
              Explorar →
            </span>
          </Link>

          {/* Division 2: Servicios Web */}
          <Link href="/servicios-web" className="group glass-card glass-card-hover rounded-2xl border-t-2 border-t-blue-500/40 p-6 text-left transition-all hover:-translate-y-1">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 group-hover:bg-blue-500/20">
              <Globe className="h-6 w-6 text-blue-500" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-white">Desarrollo Web</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted">
              Sitios web, e-commerce y aplicaciones a medida con tecnologías modernas.
            </p>
            <span className="inline-flex items-center text-sm font-semibold text-blue-400 group-hover:text-blue-300">
              Ver servicios →
            </span>
          </Link>

          {/* Division 3: Soluciones Propias */}
          <Link href="/soluciones-propias" className="group glass-card glass-card-hover rounded-2xl border-t-2 border-t-emerald-500/40 p-6 text-left transition-all hover:-translate-y-1">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10 group-hover:bg-emerald-500/20">
              <Code2 className="h-6 w-6 text-emerald-500" />
            </div>
            <h3 className="mb-2 text-lg font-bold text-white">Soluciones Propias</h3>
            <p className="mb-4 text-sm leading-relaxed text-muted">
              Software desarrollado internamente para condominios, facturación y más.
            </p>
            <span className="inline-flex items-center text-sm font-semibold text-emerald-400 group-hover:text-emerald-300">
              Conocer productos →
            </span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/partner-a2" className="btn-primary">
            Catálogo a2
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/servicios-web" className="btn-secondary">
            <Sparkles className="h-4 w-4" />
            Servicios Web
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-6 border-y border-white/5 py-8"
        >
          {[
            { value: '15+', label: 'Años de experiencia' },
            { value: '500+', label: 'Clientes activos' },
            { value: '24/7', label: 'Soporte técnico' },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-black text-white md:text-4xl">{stat.value}</p>
              <p className="mt-1 text-xs text-muted md:text-sm">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
