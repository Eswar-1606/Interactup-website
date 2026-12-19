import React from 'react';
import {
  Mic,
  Flame,
  Camera,
  Sparkles,
  Compass,
  Users,
  Megaphone,
  Award,
  BookOpen,
  Globe,
  Layers,
  TrendingUp,
} from 'lucide-react';

export type PanelVariant =
  | 'purple'
  | 'amber'
  | 'slate'
  | 'emerald'
  | 'indigo'
  | 'rose';

export type PanelIconName =
  | 'mic'
  | 'flame'
  | 'camera'
  | 'sparkles'
  | 'compass'
  | 'users'
  | 'megaphone'
  | 'award'
  | 'book'
  | 'globe'
  | 'layers'
  | 'trending';

const VARIANT_STYLES: Record<PanelVariant, string> = {
  purple:
    'from-[#1E1338] via-[#0E0B1A] to-[#08080B] border-electric-purple/20',
  amber:
    'from-[#2A1A05] via-[#130E08] to-[#08080B] border-warm-solar-orange/20',
  slate:
    'from-[#181B24] via-[#0D0F14] to-[#08080B] border-white/10',
  emerald:
    'from-[#0B221B] via-[#091210] to-[#08080B] border-emerald-500/20',
  indigo:
    'from-[#141A3A] via-[#0C0E1B] to-[#08080B] border-indigo-400/20',
  rose:
    'from-[#28121D] via-[#120A0E] to-[#08080B] border-rose-400/20',
};

const ICON_COLOR: Record<PanelVariant, string> = {
  purple: 'text-electric-purple',
  amber: 'text-warm-solar-orange',
  slate: 'text-white/80',
  emerald: 'text-emerald-400',
  indigo: 'text-indigo-300',
  rose: 'text-rose-300',
};

const GLOW_COLOR: Record<PanelVariant, string> = {
  purple: 'bg-electric-purple/20',
  amber: 'bg-warm-solar-orange/20',
  slate: 'bg-white/10',
  emerald: 'bg-emerald-500/15',
  indigo: 'bg-indigo-500/20',
  rose: 'bg-rose-500/15',
};

function renderIcon(name: PanelIconName, className: string) {
  switch (name) {
    case 'mic':
      return <Mic className={className} aria-hidden="true" />;
    case 'flame':
      return <Flame className={className} aria-hidden="true" />;
    case 'camera':
      return <Camera className={className} aria-hidden="true" />;
    case 'compass':
      return <Compass className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

interface EditorialPanelProps {
  variant?: PanelVariant;
  icon?: PanelIconName;
  eyebrow?: string;
  headline?: string;
  subline?: string;
  monogram?: string;
  className?: string;
}

/**
 * Pure CSS/SVG editorial visual surface for new sections so no private
 * external URLs (lh3.googleusercontent.com/aida/...) are added.
 */
export const EditorialPanel: React.FC<EditorialPanelProps> = ({
  variant = 'purple',
  icon = 'sparkles',
  eyebrow,
  headline,
  subline,
  monogram,
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br ${VARIANT_STYLES[variant]} flex flex-col justify-between p-5 ${className}`}
    >
      {/* Subtle geometric grid */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.07] pointer-events-none"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id={`grid-${variant}-${icon}`}
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="white"
              strokeWidth="0.6"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${variant}-${icon})`} />
      </svg>

      {/* Ambient radial glow */}
      <div
        aria-hidden="true"
        className={`absolute -top-12 -right-12 w-44 h-44 rounded-full blur-3xl pointer-events-none ${GLOW_COLOR[variant]}`}
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        {eyebrow ? (
          <span className="font-label text-label-sm uppercase text-white/70 truncate">
            {eyebrow}
          </span>
        ) : (
          <span />
        )}
        <div
          className={`w-9 h-9 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center shrink-0 ${ICON_COLOR[variant]}`}
        >
          {renderIcon(icon, 'w-4 h-4')}
        </div>
      </div>

      {monogram ? (
        <div className="relative z-10 my-auto flex items-center justify-center py-4">
          <div className="w-20 h-20 rounded-2xl bg-black/45 border border-white/15 flex items-center justify-center">
            <span className="font-display text-3xl font-bold tracking-tight text-white">
              {monogram}
            </span>
          </div>
        </div>
      ) : null}

      <div className="relative z-10 mt-auto">
        {headline && (
          <p className="font-headline text-title-md text-white text-balance leading-snug">
            {headline}
          </p>
        )}
        {subline && (
          <p className="font-body text-label-md text-white/65 mt-1 truncate">
            {subline}
          </p>
        )}
      </div>
    </div>
  );
};
