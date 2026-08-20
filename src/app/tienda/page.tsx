import pool from '@/db';
import PageHeader from '@/components/PageHeader';
import ProductCard from '@/components/ProductCard';
import { Package, Code2, LayoutGrid } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function TiendaPage() {
  const { rows: productos } = await pool.query(
    'SELECT * FROM productos WHERE activo = true ORDER BY es_oficial_a2 DESC, id ASC'
  );

  const oficiales = productos.filter((p) => p.es_oficial_a2);
  const propios = productos.filter((p) => !p.es_oficial_a2);

  return (
    <div className="page-container py-12 md:py-16">
      <PageHeader
        badge="Catálogo"
        title="Soluciones para"
        highlight="tu empresa"
        description="Software administrativo oficial a2 Softway y servicios de desarrollo web a medida."
      />

      <div className="mb-10 flex flex-wrap gap-3">
        <button type="button" className="flex items-center gap-2 rounded-full border border-a2red/30 bg-a2red/10 px-4 py-2 text-sm font-semibold text-white">
          <LayoutGrid className="h-4 w-4" />
          Todos ({productos.length})
        </button>
        <button type="button" className="flex items-center gap-2 rounded-full border border-white/8 bg-white/4 px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-white/15 hover:text-white">
          <Package className="h-4 w-4" />
          Software a2 ({oficiales.length})
        </button>
        <button type="button" className="flex items-center gap-2 rounded-full border border-white/8 bg-white/4 px-4 py-2 text-sm font-medium text-muted transition-colors hover:border-white/15 hover:text-white">
          <Code2 className="h-4 w-4" />
          Desarrollo ({propios.length})
        </button>
      </div>

      {oficiales.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-white">
            <span className="h-px flex-1 bg-gradient-to-r from-a2red/50 to-transparent" />
            Software Oficial a2
            <span className="h-px flex-1 bg-gradient-to-l from-a2red/50 to-transparent" />
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {oficiales.map((prod) => (
              <ProductCard key={prod.id} prod={prod} />
            ))}
          </div>
        </section>
      )}

      {propios.length > 0 && (
        <section>
          <h2 className="mb-6 flex items-center gap-3 text-xl font-bold text-white">
            <span className="h-px flex-1 bg-gradient-to-r from-blue-500/40 to-transparent" />
            Servicios de Desarrollo
            <span className="h-px flex-1 bg-gradient-to-l from-blue-500/40 to-transparent" />
          </h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {propios.map((prod) => (
              <ProductCard key={prod.id} prod={prod} />
            ))}
          </div>
        </section>
      )}

      {productos.length === 0 && (
        <div className="glass-card rounded-2xl py-20 text-center">
          <Package className="mx-auto mb-4 h-12 w-12 text-muted/30" />
          <p className="text-lg font-semibold text-white">Catálogo vacío</p>
          <p className="mt-1 text-sm text-muted">Ejecuta el script de población de base de datos.</p>
        </div>
      )}
    </div>
  );
}
