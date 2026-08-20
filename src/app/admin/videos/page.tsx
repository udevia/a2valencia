import pool from '@/db';
import { revalidatePath } from 'next/cache';
import PageHeader from '@/components/PageHeader';
import { getYoutubeThumbnail } from '@/lib/video';
import { Eye, EyeOff, Plus, Save, Trash2, Video } from 'lucide-react';

export const dynamic = 'force-dynamic';

export default async function AdminVideosPage() {
  const { rows: videos } = await pool.query(
    'SELECT * FROM videos ORDER BY orden ASC, id ASC'
  );

  async function crearVideo(formData: FormData) {
    'use server';
    const titulo = formData.get('titulo') as string;
    const descripcion = formData.get('descripcion') as string;
    const url_video = formData.get('url_video') as string;
    const plataforma = (formData.get('plataforma') as string) || 'youtube';
    const orden = parseInt(formData.get('orden') as string) || 0;
    const thumbnail_url = getYoutubeThumbnail(url_video);

    await pool.query(
      `INSERT INTO videos (titulo, descripcion, url_video, plataforma, thumbnail_url, orden)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [titulo, descripcion, url_video, plataforma, thumbnail_url, orden]
    );
    revalidatePath('/admin/videos');
    revalidatePath('/');
  }

  async function actualizarVideo(formData: FormData) {
    'use server';
    const id = formData.get('id');
    const titulo = formData.get('titulo') as string;
    const descripcion = formData.get('descripcion') as string;
    const url_video = formData.get('url_video') as string;
    const plataforma = formData.get('plataforma') as string;
    const orden = parseInt(formData.get('orden') as string) || 0;
    const thumbnail_url = getYoutubeThumbnail(url_video);

    await pool.query(
      `UPDATE videos SET titulo=$1, descripcion=$2, url_video=$3, plataforma=$4,
       thumbnail_url=$5, orden=$6, actualizado_en=CURRENT_TIMESTAMP WHERE id=$7`,
      [titulo, descripcion, url_video, plataforma, thumbnail_url, orden, id]
    );
    revalidatePath('/admin/videos');
    revalidatePath('/');
  }

  async function toggleActivo(formData: FormData) {
    'use server';
    const id = formData.get('id');
    await pool.query(
      'UPDATE videos SET activo = NOT activo, actualizado_en = CURRENT_TIMESTAMP WHERE id = $1',
      [id]
    );
    revalidatePath('/admin/videos');
    revalidatePath('/');
  }

  async function eliminarVideo(formData: FormData) {
    'use server';
    const id = formData.get('id');
    await pool.query('DELETE FROM videos WHERE id = $1', [id]);
    revalidatePath('/admin/videos');
    revalidatePath('/');
  }

  return (
    <>
      <PageHeader
        badge="Contenido"
        title="Gestión de"
        highlight="videos"
        description="Administra los tutoriales y demos que aparecen en la página principal."
      />

      {/* Formulario nuevo video */}
      <div className="glass-card mb-8 rounded-2xl p-6">
        <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-white">
          <Plus className="h-5 w-5 text-a2red" />
          Agregar video
        </h2>
        <form action={crearVideo} className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Título</label>
            <input name="titulo" required className="input-field" placeholder="Introducción a a2 Administrativo" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">URL del video</label>
            <input name="url_video" required className="input-field" placeholder="https://youtube.com/watch?v=..." />
          </div>
          <div className="md:col-span-2">
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Descripción</label>
            <textarea name="descripcion" rows={2} className="input-field resize-none" placeholder="Breve descripción del video..." />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Plataforma</label>
            <select name="plataforma" className="input-field">
              <option value="youtube">YouTube</option>
              <option value="vimeo">Vimeo</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-muted">Orden</label>
            <input name="orden" type="number" defaultValue={videos.length + 1} className="input-field" />
          </div>
          <div className="md:col-span-2">
            <button type="submit" className="btn-primary !py-2.5 !text-sm">
              <Plus className="h-4 w-4" />
              Agregar video
            </button>
          </div>
        </form>
      </div>

      {/* Lista de videos */}
      <div className="space-y-4">
        {videos.map((video) => (
          <div key={video.id} className="glass-card rounded-2xl p-6">
            <form action={actualizarVideo} className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
              <input type="hidden" name="id" value={video.id} />

              <div className="lg:col-span-1">
                <div className="relative h-16 w-full overflow-hidden rounded-lg bg-black lg:w-24">
                  {(video.thumbnail_url ?? getYoutubeThumbnail(video.url_video)) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={video.thumbnail_url ?? getYoutubeThumbnail(video.url_video)!}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <Video className="h-6 w-6 text-muted" />
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-4">
                <label className="mb-1 block text-xs text-muted">Título</label>
                <input name="titulo" defaultValue={video.titulo} className="input-field !text-sm" />
              </div>

              <div className="lg:col-span-4">
                <label className="mb-1 block text-xs text-muted">URL</label>
                <input name="url_video" defaultValue={video.url_video} className="input-field !text-sm" />
              </div>

              <div className="lg:col-span-1">
                <label className="mb-1 block text-xs text-muted">Orden</label>
                <input name="orden" type="number" defaultValue={video.orden} className="input-field !text-sm" />
              </div>

              <div className="lg:col-span-2 flex gap-2">
                <select name="plataforma" defaultValue={video.plataforma} className="input-field !text-sm">
                  <option value="youtube">YouTube</option>
                  <option value="vimeo">Vimeo</option>
                </select>
              </div>

              <div className="lg:col-span-10">
                <label className="mb-1 block text-xs text-muted">Descripción</label>
                <input name="descripcion" defaultValue={video.descripcion ?? ''} className="input-field !text-sm" />
              </div>

              <div className="lg:col-span-2 flex items-end gap-2">
                <button type="submit" className="flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-white/5 py-2.5 text-xs font-bold text-white hover:bg-a2red">
                  <Save className="h-3.5 w-3.5" />
                  Guardar
                </button>
              </div>
            </form>

            <div className="mt-3 flex items-center gap-2 border-t border-white/5 pt-3">
              <form action={toggleActivo}>
                <input type="hidden" name="id" value={video.id} />
                <button
                  type="submit"
                  className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    video.activo ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                  }`}
                >
                  {video.activo ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                  {video.activo ? 'Visible' : 'Oculto'}
                </button>
              </form>
              <form action={eliminarVideo}>
                <input type="hidden" name="id" value={video.id} />
                <button type="submit" className="flex items-center gap-1.5 rounded-lg bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-400 hover:bg-red-500/20">
                  <Trash2 className="h-3.5 w-3.5" />
                  Eliminar
                </button>
              </form>
            </div>
          </div>
        ))}

        {videos.length === 0 && (
          <div className="glass-card rounded-2xl py-16 text-center text-muted">
            No hay videos. Agrega el primero arriba.
          </div>
        )}
      </div>
    </>
  );
}
