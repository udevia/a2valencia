import pool from '@/db';
import { revalidatePath } from 'next/cache';
import PageHeader from '@/components/PageHeader';
import { PLATFORM_OPTIONS, getPlatformConfig } from '@/lib/social';
import { Eye, EyeOff, Save } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminRedesPage() {
  const { rows: redes } = await pool.query(
    'SELECT * FROM redes_sociales ORDER BY orden ASC, id ASC'
  );

  async function actualizarRed(formData: FormData) {
    'use server';
    const id = formData.get('id');
    const nombre_display = formData.get('nombre_display') as string;
    const url_perfil = formData.get('url_perfil') as string;
    const handle = formData.get('handle') as string;
    const descripcion = formData.get('descripcion') as string;
    const seguidores_display = formData.get('seguidores_display') as string;
    const orden = parseInt(formData.get('orden') as string) || 0;

    await pool.query(
      `UPDATE redes_sociales SET nombre_display=$1, url_perfil=$2, handle=$3,
       descripcion=$4, seguidores_display=$5, orden=$6, actualizado_en=CURRENT_TIMESTAMP WHERE id=$7`,
      [nombre_display, url_perfil, handle, descripcion, seguidores_display || null, orden, id]
    );
    revalidatePath('/admin/redes');
    revalidatePath('/');
  }

  async function toggleActivo(formData: FormData) {
    'use server';
    const id = formData.get('id');
    await pool.query(
      'UPDATE redes_sociales SET activo = NOT activo, actualizado_en = CURRENT_TIMESTAMP WHERE id = $1',
      [id]
    );
    revalidatePath('/admin/redes');
    revalidatePath('/');
  }

  async function crearRed(formData: FormData) {
    'use server';
    const plataforma = formData.get('plataforma') as string;
    const nombre_display = formData.get('nombre_display') as string;
    const url_perfil = formData.get('url_perfil') as string;
    const handle = formData.get('handle') as string;
    const descripcion = formData.get('descripcion') as string;
    const seguidores_display = formData.get('seguidores_display') as string;
    const orden = parseInt(formData.get('orden') as string) || 0;

    await pool.query(
      `INSERT INTO redes_sociales (plataforma, nombre_display, url_perfil, handle, descripcion, seguidores_display, orden)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       ON CONFLICT (plataforma) DO UPDATE SET
         nombre_display = EXCLUDED.nombre_display,
         url_perfil = EXCLUDED.url_perfil,
         handle = EXCLUDED.handle,
         descripcion = EXCLUDED.descripcion,
         seguidores_display = EXCLUDED.seguidores_display,
         orden = EXCLUDED.orden,
         actualizado_en = CURRENT_TIMESTAMP`,
      [plataforma, nombre_display, url_perfil, handle, descripcion, seguidores_display || null, orden]
    );
    revalidatePath('/admin/redes');
    revalidatePath('/');
  }

  return (
    <>
      <PageHeader
        badge="Comunidad"
        title="Redes"
        highlight="sociales"
        description="Configura los cuadros de redes sociales que aparecen en la página principal."
      />

      {/* Agregar red */}
      <div className="glass-card mb-8 rounded-2xl p-6">
        <h2 className="mb-4 text-lg font-bold text-white">Agregar / actualizar red social</h2>
        <form action={crearRed} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Plataforma</label>
            <select name="plataforma" required className="input-field">
              {PLATFORM_OPTIONS.map((p) => (
                <option key={p.value} value={p.value}>{p.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Nombre display</label>
            <input name="nombre_display" required className="input-field" placeholder="Instagram" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">URL del perfil</label>
            <input name="url_perfil" required className="input-field" placeholder="https://instagram.com/..." />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Handle / Usuario</label>
            <input name="handle" className="input-field" placeholder="@a2valencia" />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Descripción</label>
            <input name="descripcion" className="input-field" placeholder="Tips, tutoriales y novedades..." />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Seguidores (display)</label>
            <input name="seguidores_display" className="input-field" placeholder="2.4K" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Orden</label>
            <input name="orden" type="number" defaultValue={redes.length + 1} className="input-field" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="btn-primary !py-2.5 !text-sm">Guardar red social</button>
          </div>
        </form>
      </div>

      {/* Lista */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {redes.map((red) => {
          const cfg = getPlatformConfig(red.plataforma);
          const Icon = cfg.icon;

          return (
            <div key={red.id} className="glass-card overflow-hidden rounded-2xl">
              <div className={`h-1 bg-gradient-to-r ${cfg.gradient}`} />
              <div className="p-6">
                <div className="mb-4 flex items-center gap-3">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${cfg.gradient} text-white`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-bold text-white">{red.nombre_display}</p>
                    <p className="text-xs text-muted capitalize">{red.plataforma}</p>
                  </div>
                </div>

                <form action={actualizarRed} className="space-y-3">
                  <input type="hidden" name="id" value={red.id} />
                  <div>
                    <label className="mb-1 block text-xs text-muted">Nombre</label>
                    <input name="nombre_display" defaultValue={red.nombre_display} className="input-field !text-sm" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted">URL</label>
                    <input name="url_perfil" defaultValue={red.url_perfil} className="input-field !text-sm" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-xs text-muted">Handle</label>
                      <input name="handle" defaultValue={red.handle ?? ''} className="input-field !text-sm" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs text-muted">Seguidores</label>
                      <input name="seguidores_display" defaultValue={red.seguidores_display ?? ''} className="input-field !text-sm" />
                    </div>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted">Descripción</label>
                    <input name="descripcion" defaultValue={red.descripcion ?? ''} className="input-field !text-sm" />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs text-muted">Orden</label>
                    <input name="orden" type="number" defaultValue={red.orden} className="input-field !text-sm !w-24" />
                  </div>
                  <button type="submit" className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-white/5 py-2.5 text-xs font-bold text-white hover:bg-a2red">
                    <Save className="h-3.5 w-3.5" />
                    Guardar cambios
                  </button>
                </form>

                <form action={toggleActivo} className="mt-3 border-t border-white/5 pt-3">
                  <input type="hidden" name="id" value={red.id} />
                  <button
                    type="submit"
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                      red.activo ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {red.activo ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                    {red.activo ? 'Visible en home' : 'Oculto'}
                  </button>
                </form>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
