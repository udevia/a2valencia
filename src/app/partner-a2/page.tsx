import type { Metadata } from 'next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ShieldCheck, Headset, FileCheck, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Partner a2 Softway | A2 Valencia',
  description: 'Distribuidor oficial a2 Softway en Valencia. Ventas, licenciamiento, soporte técnico, instalación y capacitación.',
};

const services = [
  {
    icon: ShieldCheck,
    title: 'Licenciamiento Oficial',
    description: 'Licencias originales a2 con registro directo en fábrica. Garantía de autenticidad y actualizaciones incluidas.',
    features: ['Licencia perpetua o suscripción', 'Registro ante a2 Softway', 'Actualizaciones de versión', 'Certificado de garantía'],
  },
  {
    icon: Headset,
    title: 'Soporte Técnico Premium',
    description: 'Asistencia especializada para todos los módulos a2. Atención remota y presencial según requerimiento.',
    features: ['Soporte remoto 24/7', 'Mesa de ayuda dedicada', 'Resolución de incidencias', 'Consultoría técnica'],
  },
  {
    icon: FileCheck,
    title: 'Implementación y Configuración',
    description: 'Puesta en marcha completa de tu sistema a2. Parametrización según procesos de tu empresa.',
    features: ['Análisis de requerimientos', 'Configuración de módulos', 'Migración de datos', 'Pruebas de operación'],
  },
  {
    icon: Wrench,
    title: 'Capacitación y Entrenamiento',
    description: 'Formación certificada para tu equipo. Cursos básicos, intermedios y avanzados por módulo.',
    features: ['Capacitación in-company', 'Material didáctico', 'Certificación de uso', 'Sesiones de refuerzo'],
  },
];

const products = [
  { name: 'a2 Administrativo', desc: 'Gestión contable, financiera e inventarios' },
  { name: 'a2 Punto de Venta', desc: 'Facturación rápida con impresoras fiscales' },
  { name: 'a2 Nómina', desc: 'Cálculo de nómina y prestaciones sociales' },
  { name: 'a2 Activos Fijos', desc: 'Control y depreciación de activos' },
  { name: 'a2 Cuentas por Cobrar/Pagar', desc: 'Gestión de cartera y proveedores' },
  { name: 'a2 Reportes Gerenciales', desc: 'Dashboards e inteligencia de negocios' },
];

export default function PartnerA2Page() {
  return (
    <div className="page-container py-12 md:py-16">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16 text-center"
      >
        <span className="section-badge mb-4">
          <ShieldCheck className="h-3.5 w-3.5" />
          Partner Certificado a2 Softway
        </span>
        <h1 className="mx-auto max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
          Soluciones Oficiales{' '}
          <span className="text-gradient">a2 Softway</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          Somos distribuidores autorizados en Valencia. Ofrecemos todo el ecosistema a2 
          con licenciamiento directo, implementación profesional y soporte técnico especializado.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/partner-a2/catalogo" className="btn-primary">
            Ver Productos a2
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contacto" className="btn-secondary">
            Solicitar Cotización
          </Link>
        </div>
      </motion.div>

      {/* Services Grid */}
      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Servicios Integrales{' '}
            <span className="text-gradient">para tu empresa</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Acompañamiento completo desde la compra hasta la operación diaria de tu software a2.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-2xl border-t-2 border-t-a2red/40 p-8"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-a2red/10">
                <service.icon className="h-6 w-6 text-a2red" />
              </div>
              <h3 className="mb-3 text-xl font-bold text-white">{service.title}</h3>
              <p className="mb-5 text-sm leading-relaxed text-muted">{service.description}</p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-a2red" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Products List */}
      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Módulos del Ecosistema{' '}
            <span className="text-gradient">a2</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Software administrativo integral para gestionar todas las áreas de tu negocio.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((prod) => (
              <div
                key={prod.name}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-white/3 p-4 transition-colors hover:border-a2red/30 hover:bg-a2red/5"
              >
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-a2red" />
                <div>
                  <h4 className="font-semibold text-white">{prod.name}</h4>
                  <p className="text-xs text-muted">{prod.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/partner-a2/catalogo" className="btn-primary">
              Ver catálogo completo con precios
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="glass-card rounded-2xl border-a2red/20 bg-a2red/5 p-10 text-center">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          ¿Listo para implementar a2 en tu empresa?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted">
          Agenda una demostración gratuita y recibe asesoría personalizada según tus necesidades.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="https://wa.me/584241234567" target="_blank" rel="noopener noreferrer" className="btn-primary">
            Contactar por WhatsApp
          </Link>
          <Link href="/contacto" className="btn-secondary">
            Agendar Demostración
          </Link>
        </div>
      </section>
    </div>
  );
}
