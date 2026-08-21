import type { Metadata } from 'next';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Globe, Code2, ShoppingCart, Smartphone, LayoutTemplate, BarChart3, ArrowRight, CheckCircle2, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Servicios de Desarrollo Web | A2 Valencia',
  description: 'Diseño web, e-commerce, aplicaciones web y móviles. Soluciones digitales a medida para tu negocio.',
};

const services = [
  {
    icon: Globe,
    title: 'Sitios Web Corporativos',
    description: 'Presencia digital profesional con diseño moderno y optimizado para SEO.',
    features: ['Diseño responsive', 'Optimización SEO', 'Panel autogestionable', 'Integración con redes'],
    price: 'Desde $350',
  },
  {
    icon: ShoppingCart,
    title: 'Tiendas E-commerce',
    description: 'Venta en línea con pasarelas de pago, gestión de inventario y envíos.',
    features: ['Catálogo de productos', 'Carrito de compras', 'Pagos en línea', 'Panel administrativo'],
    price: 'Desde $550',
  },
  {
    icon: Code2,
    title: 'Aplicaciones Web a Medida',
    description: 'Sistemas personalizados para automatizar procesos específicos de tu negocio.',
    features: ['Desarrollo desde cero', 'Integración con APIs', 'Base de datos personalizada', 'Reportes en tiempo real'],
    price: 'Cotizar',
  },
  {
    icon: Smartphone,
    title: 'Aplicaciones Móviles',
    description: 'Apps nativas e híbridas para iOS y Android conectadas a tu operación.',
    features: ['iOS y Android', 'Notificaciones push', 'Offline mode', 'Sincronización en nube'],
    price: 'Cotizar',
  },
  {
    icon: LayoutTemplate,
    title: 'Landing Pages',
    description: 'Páginas de aterrizaje optimizadas para campañas y conversión.',
    features: ['Diseño persuasivo', 'Formularios de contacto', 'Analytics integrado', 'A/B testing'],
    price: 'Desde $180',
  },
  {
    icon: BarChart3,
    title: 'Dashboards y BI',
    description: 'Tableros de control para visualización de datos y toma de decisiones.',
    features: ['Gráficos interactivos', 'Datos en tiempo real', 'Exporte de reportes', 'Acceso multiusuario'],
    price: 'Cotizar',
  },
];

const technologies = [
  'Next.js 14+', 'React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 
  'PostgreSQL', 'Redis', 'Docker', 'AWS/Vercel', 'Framer Motion'
];

const process = [
  { step: '01', title: 'Descubrimiento', desc: 'Análisis de requerimientos y definición del alcance.' },
  { step: '02', title: 'Diseño UX/UI', desc: 'Prototipado y validación de la experiencia de usuario.' },
  { step: '03', title: 'Desarrollo', desc: 'Implementación con las mejores prácticas y código limpio.' },
  { step: '04', title: 'Pruebas', desc: 'Testing funcional, de rendimiento y seguridad.' },
  { step: '05', title: 'Lanzamiento', desc: 'Despliegue en producción y capacitación.' },
  { step: '06', title: 'Soporte', desc: 'Mantenimiento continuo y mejoras iterativas.' },
];

export default function ServiciosWebPage() {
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
          <Zap className="h-3.5 w-3.5" />
          A2 Web Studio
        </span>
        <h1 className="mx-auto max-w-4xl text-4xl font-black leading-tight text-white md:text-6xl lg:text-7xl">
          Desarrollo Web{' '}
          <span className="text-gradient bg-gradient-to-r from-blue-500 to-violet-500">Profesional</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">
          Creamos soluciones digitales a medida que impulsan tu negocio. 
          Desde sitios web hasta aplicaciones complejas integradas con tu operación.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link href="/servicios-web/cotizar" className="btn-primary" style={{ background: 'linear-gradient(to right, #3b82f6, #8b5cf6)' }}>
            Solicitar Cotización
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/servicios-web/portafolio" className="btn-secondary">
            Ver Portafolio
          </Link>
        </div>
      </motion.div>

      {/* Services Grid */}
      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Nuestros{' '}
            <span className="text-gradient bg-gradient-to-r from-blue-500 to-violet-500">Servicios</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Soluciones digitales completas diseñadas para escalar tu negocio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-card rounded-2xl border-t-2 border-t-blue-500/40 p-7 transition-transform hover:-translate-y-1"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                <service.icon className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-white">{service.title}</h3>
              <p className="mb-4 text-sm leading-relaxed text-muted">{service.description}</p>
              <ul className="mb-5 space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-xs text-foreground">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-500" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between border-t border-white/5 pt-4">
                <span className="text-sm font-semibold text-white">{service.price}</span>
                <Link href="/servicios-web/cotizar" className="text-xs font-medium text-blue-400 hover:text-blue-300">
                  Más detalles →
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Technologies */}
      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Stack{' '}
            <span className="text-gradient bg-gradient-to-r from-blue-500 to-violet-500">Tecnológico</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Utilizamos las tecnologías más modernas para garantizar rendimiento y escalabilidad.
          </p>
        </div>

        <div className="glass-card rounded-2xl p-8">
          <div className="flex flex-wrap justify-center gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-2 text-sm font-medium text-blue-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Proceso de{' '}
            <span className="text-gradient bg-gradient-to-r from-blue-500 to-violet-500">Trabajo</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Metodología ágil para entregar proyectos a tiempo y con la máxima calidad.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {process.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              className="relative overflow-hidden rounded-xl border border-white/5 bg-white/3 p-6"
            >
              <span className="absolute -right-4 -top-4 text-8xl font-black text-white/5">
                {item.step}
              </span>
              <h3 className="relative text-lg font-bold text-white">{item.title}</h3>
              <p className="relative mt-2 text-sm text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="glass-card rounded-2xl border-blue-500/20 bg-blue-500/5 p-10 text-center">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          ¿Tienes un proyecto en mente?
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted">
          Cuéntanos tu idea y te ayudaremos a convertirla en realidad con una solución digital a medida.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link href="https://wa.me/584241234567" target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ background: 'linear-gradient(to right, #3b82f6, #8b5cf6)' }}>
            Contactar por WhatsApp
          </Link>
          <Link href="/servicios-web/cotizar" className="btn-secondary">
            Formulario de Cotización
          </Link>
        </div>
      </section>
    </div>
  );
}
