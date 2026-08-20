import pool from '@/db';
import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import { ArrowRight, Package, Share2, Video } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
  const [productos, videos, redes] = await Promise.all([
    pool.query('SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE activo)::int AS activos FROM productos'),
    pool.query('SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE activo)::int AS activos FROM videos'),
    pool.query('SELECT COUNT(*)::int AS total, COUNT(*) FILTER (WHERE activo)::int AS activos FROM redes_sociales'),
  ]);

  const cards = [
    {
      href: '/admin/productos',
      label: 'Productos',
      icon: Package,
      total: productos.rows[0].total,
      activos: productos.rows[0].activos,
      color: 'text-a2red',
    },
    {
      href: '/admin/videos',
      label: 'Videos',
      icon: Video,
      total: videos.rows[0].total,
      activos: videos.rows[0].activos,
      color: 'text-violet-400',
    },
    {
      href: '/admin/redes',
      label: 'Redes Sociales',
      icon: Share2,
      total: redes.rows[0].total,
      activos: redes.rows[0].activos,
      color: 'text-blue-400',
    },
  ];

  return (
    <>
      <PageHeader
        badge="Administración"
        title="Panel"
        highlight="de control"
        description="Gestiona el catálogo, videos tutoriales y presencia en redes sociales."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="glass-card glass-card-hover group rounded-2xl p-6"
          >
            <div className="flex items-center justify-between">
              <card.icon className={`h-8 w-8 ${card.color}`} />
              <ArrowRight className="h-5 w-5 text-muted transition-transform group-hover:translate-x-1 group-hover:text-white" />
            </div>
            <p className="mt-4 text-sm font-semibold uppercase tracking-wider text-muted">
              {card.label}
            </p>
            <p className="mt-1 text-4xl font-black text-white">{card.total}</p>
            <p className="mt-1 text-xs text-emerald-400">{card.activos} activos</p>
          </Link>
        ))}
      </div>
    </>
  );
}
