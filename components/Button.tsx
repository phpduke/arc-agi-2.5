import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '',
  ...props 
}) => {
  const baseStyles = "relative group px-8 py-4 font-mono font-bold text-sm tracking-widest uppercase transition-all duration-200 transform active:scale-95 flex items-center justify-center gap-2 clip-path-slant overflow-hidden";
  
  const variants = {
    primary: `
      bg-neon-blue text-black
      hover:bg-white hover:shadow-[0_0_30px_rgba(0,243,255,0.6)]
    `,
    secondary: `
      bg-neon-purple text-black
      hover:bg-white hover:shadow-[0_0_30px_rgba(188,19,254,0.6)]
    `,
    outline: `
      bg-transparent border-2 border-zinc-700 text-gray-300
      hover:border-neon-blue hover:text-neon-blue hover:shadow-[inset_0_0_20px_rgba(0,243,255,0.1)]
    `,
    ghost: "text-gray-400 hover:text-neon-blue bg-transparent border-none shadow-none"
  };

  // For primary/secondary, we simulate the border via a parent or box-shadow mostly, 
  // but since we used clip-path, standard borders might get cut. 
  // We will use a simplified approach: solid backgrounds for primary.

  return (
    <button 
      className={`
        ${baseStyles} 
        ${variants[variant]} 
        ${fullWidth ? 'w-full' : ''} 
        ${className}
      `}
      {...props}
    >
      {/* Glitch overlay on hover */}
      <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12"></div>
      
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </button>
  );
};