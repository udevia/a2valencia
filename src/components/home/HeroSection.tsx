'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, BadgeCheck, Sparkles } from 'lucide-react';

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
            Distribuidor Autorizado a2 Softway
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-white md:text-7xl lg:text-8xl"
        >
          Soluciones que{' '}
          <span className="text-gradient">Impulsan</span>
          <br />
          tu Negocio
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl"
        >
          Software administrativo oficial, e-commerce conectado a tu inventario
          y desarrollo web a medida. Todo en un solo ecosistema.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/tienda" className="btn-primary">
            Ver Catálogo a2
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/tienda?cat=web" className="btn-secondary">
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
