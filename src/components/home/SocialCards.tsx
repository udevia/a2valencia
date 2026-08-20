'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Users } from 'lucide-react';
import { getPlatformConfig } from '@/lib/social';
import type { RedSocial } from '@/types/content';

export default function SocialCards({ redes }: { redes: RedSocial[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {redes.map((red, i) => {
        const cfg = getPlatformConfig(red.plataforma);
        const Icon = cfg.icon;

        return (
          <motion.a
            key={red.id}
            href={red.url_perfil}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className={`group glass-card glass-card-hover relative overflow-hidden rounded-2xl p-6 shadow-lg ${cfg.glow}`}
          >
            {/* Barra de color superior */}
            <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${cfg.gradient}`} />

            <div className="flex items-start justify-between">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${cfg.gradient} text-white shadow-lg`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
            </div>

            <h3 className="mt-5 text-lg font-bold text-white">{red.nombre_display}</h3>

            {red.handle && (
              <p className="mt-0.5 text-sm font-medium text-muted">{red.handle}</p>
            )}

            {red.descripcion && (
              <p className="mt-3 text-sm leading-relaxed text-muted line-clamp-2">
                {red.descripcion}
              </p>
            )}

            <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
              {red.seguidores_display ? (
                <span className="flex items-center gap-1.5 text-xs text-muted">
                  <Users className="h-3.5 w-3.5" />
                  {red.seguidores_display} seguidores
                </span>
              ) : (
                <span className="text-xs text-muted">Contáctanos</span>
              )}
              <span className="text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100">
                Visitar →
              </span>
            </div>
          </motion.a>
        );
      })}
    </div>
  );
}
