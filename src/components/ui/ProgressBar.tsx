import React from 'react';
import { motion } from 'motion/react';

interface ProgressBarProps {
  percentage: number;
  size?: 'sm' | 'md';
  gradient?: string;
  label?: { left: string; right: string };
}

const sizeStyles = {
  sm: 'h-1.5',
  md: 'h-2',
};

export default function ProgressBar({
  percentage,
  size = 'md',
  gradient = 'bg-gradient-to-r from-purple-500 via-fuchsia-500 to-cyan-400',
  label,
}: ProgressBarProps) {
  return (
    <div className="space-y-2">
      {label && (
        <div className="flex justify-between items-center text-xs">
          <span className="text-gray-400 font-medium">{label.left}</span>
          <span className="text-cyan-400 font-extrabold">{label.right}</span>
        </div>
      )}
      <div className={`${sizeStyles[size]} bg-white/5 rounded-full overflow-hidden`}>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${Math.min(100, percentage)}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className={`h-full ${gradient} rounded-full`}
        />
      </div>
    </div>
  );
}
