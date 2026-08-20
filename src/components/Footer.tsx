import Link from 'next/link';
import pool from '@/db';
import { Mail, MapPin, Phone } from 'lucide-react';
import { getPlatformConfig } from '@/lib/social';
import type { RedSocial } from '@/types/content';

export default async function Footer() {
  let redes: RedSocial[] = [];
  try {
    const { rows } = await pool.query<RedSocial>(
      'SELECT * FROM redes_sociales WHERE activo = true ORDER BY orden ASC LIMIT 4'
    );
    redes = rows;
  } catch {
    // Tabla aún no migrada
  }

  return (
    <footer className="mt-auto border-t border-white/5 bg-surface/50">
      <div className="page-container py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-a2red to-a2red-dark text-xs font-black text-white">
                a2
              </div>
              <span className="text-xl font-black tracking-tight">
                <span className="text-white">a2</span>
                <span className="text-a2red">Valencia</span>
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Distribuidores autorizados de a2 Softway en Valencia, Venezuela.
              Software administrativo, punto de venta y desarrollo web a medida.
            </p>

            {redes.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {redes.map((red) => {
                  const cfg = getPlatformConfig(red.plataforma);
                  const Icon = cfg.icon;
                  return (
                    <a
                      key={red.id}
                      href={red.url_perfil}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={red.nombre_display}
                      className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${cfg.gradient} text-white transition-transform hover:scale-110`}
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Enlaces</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link href="/tienda" className="transition-colors hover:text-white">Catálogo</Link></li>
              <li><Link href="/tienda?cat=web" className="transition-colors hover:text-white">Servicios Web</Link></li>
              <li><Link href="/checkout" className="transition-colors hover:text-white">Checkout</Link></li>
              <li><Link href="/admin" className="transition-colors hover:text-white">Admin</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">Contacto</h4>
            <ul className="space-y-3 text-sm text-muted">
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-a2red" />
                Valencia, Carabobo, VE
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-a2red" />
                contacto@a2valencia.com
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-a2red" />
                +58 241-000-0000
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-muted sm:flex-row">
          <p>© 2026 a2 Valencia. Todos los derechos reservados.</p>
          <p className="text-muted/60">Distribuidor autorizado a2 Softway</p>
        </div>
      </div>
    </footer>
  );
}
