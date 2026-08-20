import pool from '@/db';
import SocialCards from '@/components/home/SocialCards';
import type { RedSocial } from '@/types/content';

export default async function SocialFeedSection() {
  let redes: RedSocial[] = [];

  try {
    const { rows } = await pool.query<RedSocial>(
      'SELECT * FROM redes_sociales WHERE activo = true ORDER BY orden ASC, id ASC'
    );
    redes = rows;
  } catch {
    return null;
  }

  if (redes.length === 0) return null;

  return (
    <section className="page-container py-20">
      <div className="mb-12 text-center">
        <span className="section-badge mb-4">Comunidad</span>
        <h2 className="text-3xl font-black text-white md:text-4xl">
          Síguenos en{' '}
          <span className="text-gradient">redes sociales</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Tutoriales, soporte en vivo, novedades y contenido exclusivo para tu negocio.
        </p>
      </div>

      <SocialCards redes={redes} />
    </section>
  );
}
