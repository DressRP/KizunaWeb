import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  glow?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = '', variant = 'primary', glow = false, children, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-bold transition-all duration-300 focus:outline-none disabled:opacity-50 disabled:pointer-events-none";
    
    const variants = {
      primary: "rounded-full px-6 py-2.5 text-sm bg-kizuna-cyan-600 text-black shadow-[0_0_15px_rgba(0,212,255,0.4)] hover:bg-kizuna-cyan-300",
      secondary: "rounded-xl px-6 py-2.5 bg-white text-black hover:bg-kizuna-text-secondary",
      outline: "rounded-xl px-6 py-2.5 glass-panel border border-white/10 text-white hover:bg-white/5",
      ghost: "rounded-full px-4 py-2 text-sm text-kizuna-text-secondary hover:text-white hover:bg-white/5",
    };

    const glowStyle = glow ? "bg-glow" : "";

    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        ref={ref}
        className={`${baseStyles} ${variants[variant]} ${glowStyle} ${className}`}
        {...props as any}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
