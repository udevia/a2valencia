import pool from '@/db';
import VideoGallery from '@/components/home/VideoGallery';
import type { Video } from '@/types/content';

export default async function VideosSection() {
  let videos: Video[] = [];

  try {
    const { rows } = await pool.query<Video>(
      'SELECT * FROM videos WHERE activo = true ORDER BY orden ASC, id ASC'
    );
    videos = rows;
  } catch {
    return null;
  }

  if (videos.length === 0) return null;

  return (
    <section className="page-container py-20">
      <div className="mb-12 text-center">
        <span className="section-badge mb-4">Video Hub</span>
        <h2 className="text-3xl font-black text-white md:text-4xl">
          Aprende con nuestros{' '}
          <span className="text-gradient">tutoriales</span>
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Demos, capacitaciones y guías paso a paso del ecosistema a2 Softway.
        </p>
      </div>

      <VideoGallery videos={videos} />
    </section>
  );
}
