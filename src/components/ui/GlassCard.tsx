import React, { ComponentProps } from 'react';

export type GlassCardProps = ComponentProps<'div'> & {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
};

export const GlassCard = ({ children, className = '', glow = false, ...props }: GlassCardProps) => {
  return (
    <div 
      className={`glass-panel rounded-3xl ${glow ? 'neon-border' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
