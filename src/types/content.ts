export type Video = {
  id: number;
  titulo: string;
  descripcion: string | null;
  url_video: string;
  plataforma: string;
  thumbnail_url: string | null;
  orden: number;
  activo: boolean;
};

export type RedSocial = {
  id: number;
  plataforma: string;
  nombre_display: string;
  url_perfil: string;
  handle: string | null;
  descripcion: string | null;
  seguidores_display: string | null;
  color_acento: string | null;
  orden: number;
  activo: boolean;
};
