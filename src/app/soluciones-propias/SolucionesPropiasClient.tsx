'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Building2, FileText, Users, Plug, ArrowRight, CheckCircle2, Code2, Clock, Package } from 'lucide-react';

const products = [
  {
    icon: Building2,
    name: 'CondoManager Pro',
    tagline: 'Gestión inteligente de condominios',
    description: 'Software completo para administrar condominios: control de pagos, reservas de áreas comunes, comunicación con residentes y reportes automatizados.',
    features: ['Control de pagos y morosidad', 'Reservas de áreas comunes', 'Comunicación con residentes', 'Reportes financieros', 'Portal web para residentes'],
    status: 'En desarrollo',
    statusColor: 'amber',
  },
  {
    icon: FileText,
    name: 'FacturaFácil',
    tagline: 'Facturación electrónica simplificada',
    description: 'Sistema de facturación electrónica integrado con el SENIAT. Emite facturas, notas de entrega y reportes fiscales en segundos.',
    features: ['Facturación electrónica SENIAT', 'Notas de entrega', 'Reportes fiscales', 'Múltiples puntos de venta', 'Respaldo en la nube'],
    status: 'Próximamente',
    statusColor: 'blue',
  },
  {
    icon: Users,
    name: 'TalentoHub',
    tagline: 'Gestión de recursos humanos',
    description: 'Plataforma integral para administración de personal: control de asistencia, nómina, evaluaciones de desempeño y expedientes digitales.',
    features: ['Control de asistencia biométrico', 'Cálculo de nómina', 'Evaluaciones de desempeño', 'Expedientes digitales', 'Portal del empleado'],
    status: 'Disponible',
    statusColor: 'emerald',
  },
  {
    icon: Plug,
    name: 'API Connector',
    tagline: 'Integración de sistemas',
    description: 'Middleware para conectar tu sistema a2 con e-commerce, marketplaces y otras plataformas. Sincronización automática de inventarios y precios.',
    features: ['Conexión con WooCommerce/Shopify', 'Sincronización de inventarios', 'Actualización de precios', 'Pedidos automáticos', 'Reportes de sincronización'],
    status: 'Disponible',
    statusColor: 'emerald',
  },
];

const benefits = [
  'Desarrollado en Venezuela, adaptado a normativas locales',
  'Soporte técnico directo sin intermediarios',
  'Personalización según necesidades específicas',
  'Integración nativa con ecosistema a2',
  'Actualizaciones continuas según feedback de usuarios',
];

export default function SolucionesPropiasClient() {
  return (
    <div className="page-container py-12 md:py-16">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16 text-center"
      >
        <span className="section-badge mb-4" style={{ background: 'rgba(16, 185, 129, 0.1)', color: '#34d399', borderColor: 'rgba(16, 185, 129, 0.2)' }}>
          <Code2 className="h-3.5 w-3.5" />
          Nuestros Desarrollos
        </span>
        <h1 className="mx-auto max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
          Software Propio{' '}
          <span className="text-gradient bg-gradient-to-r from-emerald-500 to-teal-500">Venezolano</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          Creamos soluciones especializadas para problemas específicos del mercado venezolano.
          Software práctico, eficiente y adaptado a nuestra realidad.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/soluciones-propias/demo" className="btn-primary" style={{ background: 'linear-gradient(to right, #10b981, #14b8a6)' }}>
            Solicitar Demostración
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/soluciones-propias/contacto" className="btn-secondary">
            Contactar Ventas
          </Link>
        </div>
      </motion.div>

      {/* Products Grid */}
      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Nuestros{' '}
            <span className="text-gradient bg-gradient-to-r from-emerald-500 to-teal-500">Productos</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Soluciones desarrolladas desde cero para cubrir necesidades específicas del mercado.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {products.map((product, idx) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-2xl border-t-2 border-t-emerald-500/40 p-7"
            >
              <div className="mb-5 flex items-start justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/10">
                  <product.icon className="h-6 w-6 text-emerald-500" />
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  product.statusColor === 'emerald' ? 'bg-emerald-500/10 text-emerald-400' :
                  product.statusColor === 'blue' ? 'bg-blue-500/10 text-blue-400' :
                  'bg-amber-500/10 text-amber-400'
                }`}>
                  {product.status}
                </span>
              </div>
              <h3 className="mb-1 text-xl font-bold text-white">{product.name}</h3>
              <p className="mb-3 text-sm font-medium text-emerald-400">{product.tagline}</p>
              <p className="mb-5 text-sm leading-relaxed text-muted">{product.description}</p>
              <ul className="mb-5 space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <Link 
                  href={`/soluciones-propias/${product.name.toLowerCase().replace(/\s+/g, '-')}`} 
                  className="text-sm font-medium text-emerald-400 hover:text-emerald-300"
                >
                  Más información →
                </Link>
                {product.status === 'Disponible' && (
                  <Link href="/soluciones-propias/demo" className="btn-primary text-xs px-3 py-1.5" style={{ background: 'linear-gradient(to right, #10b981, #14b8a6)' }}>
                    Agendar Demo
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Benefits */}
      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            ¿Por qué elegir nuestro{' '}
            <span className="text-gradient bg-gradient-to-r from-emerald-500 to-teal-500">software propio</span>?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Ventajas competitivas de usar soluciones desarrolladas localmente.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {benefits.map((benefit, idx) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/3 p-4"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <p className="text-sm font-medium text-foreground">{benefit}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="glass-card rounded-2xl border-emerald-500/20 bg-emerald-500/5 p-10 text-center">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          ¿Necesitas una solución a medida?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted">
          Si ninguno de nuestros productos cubre tu necesidad, podemos desarrollar software personalizado para tu empresa.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="https://wa.me/584241234567" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: 'linear-gradient(to right, #10b981, #14b8a6)' }}>
            Contactar por WhatsApp
          </Link>
          <Link href="/soluciones-propias/cotizar" className="btn-secondary">
            Solicitar Desarrollo Personalizado
          </Link>
        </div>
      </section>
    </div>
  );
}
