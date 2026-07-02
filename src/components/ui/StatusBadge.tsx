import React from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

interface StatusBadgeProps {
  children: React.ReactNode;
  variant: BadgeVariant;
  glow?: boolean;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  warning: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  danger: 'bg-red-500/10 text-red-400 border-red-500/20',
  info: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  neutral: 'bg-white/5 text-gray-400 border-white/5',
};

const glowStyles: Record<BadgeVariant, string> = {
  success: 'shadow-[0_0_10px_rgba(16,185,129,0.15)]',
  warning: 'shadow-[0_0_10px_rgba(245,158,11,0.15)]',
  danger: 'shadow-[0_0_10px_rgba(239,68,68,0.15)]',
  info: 'shadow-[0_0_10px_rgba(6,182,212,0.15)]',
  neutral: '',
};

export default function StatusBadge({
  children,
  variant,
  glow = false,
  className = '',
}: StatusBadgeProps) {
  return (
    <span
      className={`text-[10px] px-2.5 py-1 rounded-full font-semibold border ${variantStyles[variant]} ${
        glow ? glowStyles[variant] : ''
      } ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Maps exercise intensity strings to badge variants.
 */
export function intensityToVariant(intensity: string): BadgeVariant {
  switch (intensity) {
    case 'Alta':
      return 'danger';
    case 'Média':
      return 'warning';
    case 'Baixa':
      return 'success';
    default:
      return 'neutral';
  }
}
