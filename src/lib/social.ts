import {
  Users, // Para Facebook
  Camera, // Para Instagram
  Briefcase, // Para Linkedin
  MessageCircle, // Para Whatsapp
  Music2, // Para Tiktok
  MessageSquare, // Para Twitter/X
  Video, // Para Youtube
  type LucideIcon,
} from 'lucide-react';

type PlatformConfig = {
  icon: LucideIcon;
  gradient: string;
  glow: string;
  label: string;
};

const PLATFORMS: Record<string, PlatformConfig> = {
  instagram: {
    icon: Camera,
    gradient: 'from-purple-600 via-pink-500 to-orange-400',
    glow: 'shadow-pink-500/20',
    label: 'Instagram',
  },
  facebook: {
    icon: Users,
    gradient: 'from-blue-600 to-blue-800',
    glow: 'shadow-blue-500/20',
    label: 'Facebook',
  },
  youtube: {
    icon: Video,
    gradient: 'from-red-600 to-red-800',
    glow: 'shadow-red-500/20',
    label: 'YouTube',
  },
  whatsapp: {
    icon: MessageCircle,
    gradient: 'from-green-500 to-green-700',
    glow: 'shadow-green-500/20',
    label: 'WhatsApp',
  },
  tiktok: {
    icon: Music2,
    gradient: 'from-gray-900 via-gray-800 to-cyan-500',
    glow: 'shadow-cyan-500/20',
    label: 'TikTok',
  },
  linkedin: {
    icon: Briefcase,
    gradient: 'from-blue-700 to-blue-900',
    glow: 'shadow-blue-500/20',
    label: 'LinkedIn',
  },
  x: {
    icon: MessageSquare,
    gradient: 'from-gray-800 to-black',
    glow: 'shadow-gray-500/20',
    label: 'X (Twitter)',
  },
};

export function getPlatformConfig(plataforma: string): PlatformConfig {
  return PLATFORMS[plataforma.toLowerCase()] ?? {
    icon: MessageCircle,
    gradient: 'from-gray-600 to-gray-800',
    glow: 'shadow-gray-500/20',
    label: plataforma,
  };
}

export const PLATFORM_OPTIONS = Object.entries(PLATFORMS).map(([key, cfg]) => ({
  value: key,
  label: cfg.label,
}));
