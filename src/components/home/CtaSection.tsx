'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, MessageCircle } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="page-container pb-24 pt-8">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-a2red/20 bg-gradient-to-br from-a2red/15 via-surface-elevated to-surface p-10 text-center md:p-16"
      >
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-a2red/20 blur-[80px]" />
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-blue-500/10 blur-[60px]" />

        <h2 className="relative text-3xl font-black text-white md:text-5xl">
          ¿Listo para digitalizar tu negocio?
        </h2>
        <p className="relative mx-auto mt-4 max-w-lg text-muted md:text-lg">
          Agenda una demo gratuita o explora nuestro catálogo de soluciones a2 Softway.
        </p>
        <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="/tienda" className="btn-primary">
            Explorar catálogo
            <ArrowRight className="h-4 w-4" />
          </Link>
          <button type="button" className="btn-secondary">
            <MessageCircle className="h-4 w-4" />
            Contactar asesor
          </button>
        </div>
      </motion.div>
    </section>
  );
}
