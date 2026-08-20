import pool from '@/db';
import { revalidatePath } from 'next/cache';
import PageHeader from '@/components/PageHeader';
import { Package, Save } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminProductosPage() {
  const { rows: productos } = await pool.query('SELECT * FROM productos ORDER BY id DESC');

  async function actualizarPrecio(formData: FormData) {
    'use server';
    const id = formData.get('id');
    const precio = formData.get('precio_usd');

    await pool.query(
      'UPDATE productos SET precio_usd = $1, actualizado_en = CURRENT_TIMESTAMP WHERE id = $2',
      [precio, id]
    );
    revalidatePath('/admin/productos');
    revalidatePath('/tienda');
  }

  return (
    <>
      <PageHeader
        badge="Catálogo"
        title="Gestión de"
        highlight="productos"
        description="Administra precios y estado del catálogo de soluciones."
      />

      <div className="glass-card overflow-hidden rounded-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-white/5 bg-white/[0.02]">
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">Producto</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">Tipo</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">Precio USD</th>
                <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-muted">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {productos.map((prod) => (
                <tr key={prod.id} className="transition-colors hover:bg-white/[0.02]">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/5">
                        <Package className="h-4 w-4 text-muted" />
                      </div>
                      <div>
                        <div className="font-semibold text-white">{prod.titulo}</div>
                        <div className="text-xs text-muted">{prod.codigo_sku}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {prod.es_oficial_a2 ? (
                      <span className="inline-flex rounded-full bg-a2red/10 px-2.5 py-1 text-xs font-semibold text-red-400">Oficial a2</span>
                    ) : (
                      <span className="inline-flex rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-semibold text-blue-400">Propio</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <form action={actualizarPrecio} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={prod.id} />
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-muted">$</span>
                        <input type="number" step="0.01" name="precio_usd" defaultValue={prod.precio_usd} className="input-field !w-28 !py-2 !pl-7 !text-sm" />
                      </div>
                      <button type="submit" className="flex items-center gap-1.5 rounded-lg bg-white/5 px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-a2red">
                        <Save className="h-3.5 w-3.5" />
                        Guardar
                      </button>
                    </form>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${prod.activo ? 'text-emerald-400' : 'text-red-400'}`}>
                      <span className={`h-2 w-2 rounded-full ${prod.activo ? 'bg-emerald-400' : 'bg-red-400'}`} />
                      {prod.activo ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
