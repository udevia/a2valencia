'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const steps = [
  { num: '01', title: 'Elige tu solución', desc: 'Explora el catálogo oficial a2 o nuestros servicios de desarrollo.' },
  { num: '02', title: 'Configura y paga', desc: 'Selecciona módulos, define usuarios y paga con tu método preferido.' },
  { num: '03', title: 'Opera con confianza', desc: 'Implementación, capacitación y soporte continuo incluidos.' },
];

export default function HowItWorksSection() {
  return (
    <section className="page-container py-20">
      <div className="glass-card overflow-hidden rounded-3xl">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="p-10 md:p-14">
            <span className="section-badge mb-4">Proceso simple</span>
            <h2 className="text-3xl font-black text-white md:text-4xl">
              De la compra a la operación en{' '}
              <span className="text-gradient">3 pasos</span>
            </h2>
            <div className="mt-10 space-y-8">
              {steps.map((step, i) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12 }}
                  className="flex gap-5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-a2red/15 text-sm font-black text-a2red">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{step.title}</h3>
                    <p className="mt-1 text-sm text-muted">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center bg-gradient-to-br from-a2red/20 via-surface-elevated to-surface p-10 md:p-14">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_40%,rgba(224,53,53,0.15),transparent_60%)]" />
            <div className="relative text-center">
              <p className="text-6xl font-black text-white/10 md:text-8xl">a2</p>
              <p className="-mt-4 text-lg font-bold text-white">Softway</p>
              <p className="mt-2 text-sm text-muted">El software #1 de Venezuela</p>
              <Link href="/tienda" className="btn-primary mt-8">
                Empezar ahora
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
