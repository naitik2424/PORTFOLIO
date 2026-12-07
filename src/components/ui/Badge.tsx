import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'amber' | 'muted';
  className?: string;
}

const variantClasses: Record<NonNullable<BadgeProps['variant']>, string> = {
  default: 'border-zinc-800 bg-zinc-900/90 text-zinc-300',
  accent: 'border-lime-400/30 bg-lime-400/10 text-lime-300',
  amber: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  muted: 'border-zinc-800/80 bg-zinc-950/80 text-zinc-400',
};

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-xs font-medium tracking-tight ${variantClasses[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
