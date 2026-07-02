import React from 'react';

type InputProps = React.ComponentPropsWithoutRef<'input'> & {
  label?: string;
  icon?: React.ReactNode;
};

export default function Input({ label, icon, className = '', ...props }: InputProps) {
  return (
    <div className="space-y-1">
      {label && (
        <label className="text-[10px] uppercase text-purple-400 font-bold tracking-wide">
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute inset-y-0 left-4 flex items-center text-purple-400 pointer-events-none">
            {icon}
          </span>
        )}
        <input
          {...props}
          className={`w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all ${
            icon ? 'pl-12' : ''
          } ${className}`}
        />
      </div>
    </div>
  );
}
