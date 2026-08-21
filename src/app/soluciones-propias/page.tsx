import type { Metadata } from 'next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Building2, FileText, Users, Wrench, ArrowRight, CheckCircle2, Code2, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Soluciones Propias | Software de Desarrollo Interno',
  description: 'Software desarrollado internamente para condominios, facturación, inventarios y más.',
};

const products = [
  {
    icon: Building2,
    name: 'CondoManager Pro',
    tagline: 'Gestión integral de condominios',
    description: 'Software especializado para la administración eficiente de conjuntos residenciales y edificios.',
    features: [
      'Control de gastos comunes y cobranza',
      'Reserva de áreas comunes en línea',
      'Gestión de visitantes y seguridad',
      'Comunicación directa con residentes',
      'Reportes financieros automáticos',
      'Portal del propietario 24/7',
    ],
    status: 'En desarrollo',
    color: 'from-emerald-500 to-teal-500',
  },
  {
    icon: FileText,
    name: 'FacturaFácil',
    tagline: 'Sistema de facturación simplificado',
    description: 'Emisión de facturas, notas de entrega y documentos fiscales adaptados a Venezuela.',
    features: [
      'Facturación fiscal con impresoras certificadas',
      'Generación de XML y PDF',
      'Control de inventario básico',
      'Reportes de ventas diarios/mensuales',
      'Integración con sistemas contables',
      'Múltiples puntos de venta',
    ],
    status: 'Próximamente',
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: Users,
    name: 'TalentoHub',
    tagline: 'Gestión de recursos humanos',
    description: 'Plataforma completa para administración de personal, nómina y desarrollo organizacional.',
    features: [
      'Expedientes digitales de empleados',
      'Control de asistencia y horarios',
      'Cálculo automático de nómina',
      'Gestión de vacaciones y permisos',
      'Evaluaciones de desempeño',
      'Capacitaciones y certificaciones',
    ],
    status: 'En planificación',
    color: 'from-pink-500 to-rose-500',
  },
  {
    icon: Code2,
    name: 'API Connector',
    tagline: 'Integración de sistemas',
    description: 'Middleware para conectar aplicaciones legacy con servicios modernos en la nube.',
    features: [
      'Conexión con APIs REST y SOAP',
      'Transformación de datos en tiempo real',
      'Cola de mensajes asíncrona',
      'Monitoreo y logging centralizado',
      'Autenticación segura OAuth2/JWT',
      'Documentación automática OpenAPI',
    ],
    status: 'Disponible bajo demanda',
    color: 'from-indigo-500 to-purple-500',
  },
];

const benefits = [
  'Desarrollado específicamente para el mercado venezolano',
  'Soporte técnico local y personalizado',
  'Integración nativa con software a2 Softway',
  'Actualizaciones continuas según necesidades del cliente',
  'Precios competitivos en bolívares y dólares',
  'Implementación rápida y capacitación incluida',
];

export default function SolucionesPropiasPage() {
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
          <Sparkles className="h-3.5 w-3.5" />
          Nuestros Desarrollos
        </span>
        <h1 className="mx-auto max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
          Software{' '}
          <span className="text-gradient bg-gradient-to-r from-emerald-500 to-teal-500">Propio</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          Creamos soluciones innovadoras para necesidades específicas del mercado. 
          Software diseñado desde cero pensando en tu operación diaria.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/soluciones-propias/demo" className="btn-primary" style={{ background: 'linear-gradient(to right, #10b981, #14b8a6)' }}>
            Solicitar Demostración
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/soluciones-propias/contacto" className="btn-secondary">
            Información Comercial
          </Link>
        </div>
      </motion.div>

      {/* Benefits Banner */}
      <section className="mb-20">
        <div className="glass-card rounded-2xl border-emerald-500/20 bg-emerald-500/5 p-8">
          <h2 className="mb-6 text-center text-2xl font-bold text-white">
            ¿Por qué elegir nuestro software propio?
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div key={benefit} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                <span className="text-sm text-foreground">{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Nuestro{' '}
            <span className="text-gradient bg-gradient-to-r from-emerald-500 to-teal-500">Portafolio</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Soluciones verticales desarrolladas con las mejores prácticas de la industria.
          </p>
        </div>

        <div className="space-y-8">
          {products.map((product, idx) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card overflow-hidden rounded-2xl border-t-2 p-0"
              style={{ borderTopColor: `var(--${product.color.split('-')[1]}-500)` }}
            >
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="p-8">
                  <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${product.color}`}>
                    <product.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mb-1 text-2xl font-bold text-white">{product.name}</h3>
                  <p className="mb-3 text-sm font-medium text-emerald-400">{product.tagline}</p>
                  <p className="mb-6 text-sm leading-relaxed text-muted">{product.description}</p>
                  
                  <ul className="mb-6 space-y-2">
                    {product.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm text-foreground">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center gap-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      product.status === 'Disponible bajo demanda' 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : 'bg-amber-500/20 text-amber-400'
                    }`}>
                      {product.status}
                    </span>
                    <Link 
                      href="/soluciones-propias/demo" 
                      className="text-sm font-medium text-emerald-400 hover:text-emerald-300"
                    >
                      Más información →
                    </Link>
                  </div>
                </div>

                <div className={`hidden bg-gradient-to-br ${product.color} lg:flex lg:items-center lg:justify-center p-8`}>
                  <div className="text-center">
                    <product.icon className="mx-auto mb-4 h-24 w-24 text-white/20" />
                    <p className="text-lg font-semibold text-white/80">¿Interesado en {product.name}?</p>
                    <p className="mt-2 text-sm text-white/60">Agenda una demostración personalizada</p>
                    <Link 
                      href="/soluciones-propias/demo"
                      className="mt-4 inline-block rounded-lg bg-white/20 px-6 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/30"
                    >
                      Solicitar Demo
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Custom Development CTA */}
      <section className="glass-card rounded-2xl border-emerald-500/20 bg-emerald-500/5 p-10 text-center">
        <Code2 className="mx-auto mb-4 h-12 w-12 text-emerald-500" />
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          ¿Necesitas un desarrollo a medida?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted">
          Además de nuestros productos estándar, creamos software personalizado 
          para automatizar procesos únicos de tu negocio.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="https://wa.me/584241234567" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: 'linear-gradient(to right, #10b981, #14b8a6)' }}>
            Consultar por WhatsApp
          </Link>
          <Link href="/soluciones-propias/contacto" className="btn-secondary">
            Formulario de Requerimientos
          </Link>
        </div>
      </section>
    </div>
  );
}
