'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import { getVideoEmbedUrl, getYoutubeThumbnail } from '@/lib/video';
import type { Video } from '@/types/content';

export default function VideoGallery({ videos }: { videos: Video[] }) {
  const [activeId, setActiveId] = useState<number | null>(videos[0]?.id ?? null);

  const featured = videos.find((v) => v.id === activeId) ?? videos[0];
  const embedUrl = featured ? getVideoEmbedUrl(featured.url_video, featured.plataforma) : null;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
      <div className="lg:col-span-3">
        <div className="glass-card overflow-hidden rounded-2xl">
          <div className="relative aspect-video bg-black">
            {embedUrl ? (
              <iframe
                key={featured?.id}
                src={`${embedUrl}?rel=0&modestbranding=1`}
                title={featured?.titulo}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <div className="flex h-full items-center justify-center text-muted">
                Video no disponible
              </div>
            )}
          </div>
          {featured && (
            <div className="p-6">
              <h3 className="text-xl font-bold text-white">{featured.titulo}</h3>
              {featured.descripcion && (
                <p className="mt-2 text-sm leading-relaxed text-muted">{featured.descripcion}</p>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:col-span-2">
        {videos.map((video) => {
          const thumb = video.thumbnail_url ?? getYoutubeThumbnail(video.url_video);
          const isActive = video.id === activeId;

          return (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveId(video.id)}
              className={`glass-card flex gap-4 rounded-xl p-3 text-left transition-all ${
                isActive
                  ? 'border-a2red/40 bg-a2red/5 ring-1 ring-a2red/20'
                  : 'hover:border-white/10'
              }`}
            >
              <div className="relative h-16 w-28 shrink-0 overflow-hidden rounded-lg bg-black">
                {thumb ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={thumb} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full items-center justify-center bg-white/5">
                    <Play className="h-5 w-5 text-muted" />
                  </div>
                )}
                <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                  <Play className="h-4 w-4 text-white" fill="white" />
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-2 text-sm font-semibold text-white">{video.titulo}</p>
                <p className="mt-1 text-xs capitalize text-muted">{video.plataforma}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
