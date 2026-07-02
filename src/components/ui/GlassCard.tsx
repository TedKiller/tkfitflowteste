import React from 'react';

type GlassCardProps = React.ComponentPropsWithoutRef<'div'> & {
  variant?: 'default' | 'hover' | 'highlighted';
  glow?: 'purple' | 'cyan' | 'none';
  padding?: 'sm' | 'md' | 'lg';
};

const glowStyles = {
  purple: 'shadow-[0_0_25px_rgba(168,85,247,0.15)]',
  cyan: 'shadow-[0_0_25px_rgba(6,182,212,0.15)]',
  none: '',
};

const paddingStyles = {
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export default function GlassCard({
  children,
  className = '',
  variant = 'default',
  glow = 'none',
  padding = 'md',
  ...props
}: GlassCardProps) {
  const baseClasses = 'glass-panel rounded-3xl relative overflow-hidden';
  const hoverClasses = variant === 'hover' ? 'glass-panel-hover cursor-pointer' : '';
  const highlightedClasses = variant === 'highlighted' ? 'border-purple-500/30' : '';

  return (
    <div
      {...props}
      className={`${baseClasses} ${hoverClasses} ${highlightedClasses} ${paddingStyles[padding]} ${glowStyles[glow]} ${className}`}
    >
      {children}
    </div>
  );
}
