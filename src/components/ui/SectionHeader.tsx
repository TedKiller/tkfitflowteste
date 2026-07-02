import React from 'react';

interface SectionHeaderProps {
  title: string;
  action?: React.ReactNode;
}

export default function SectionHeader({ title, action }: SectionHeaderProps) {
  return (
    <div className="w-full flex justify-between items-center bg-white/3 border border-white/8 rounded-2xl p-4">
      <span className="text-sm font-bold text-white uppercase tracking-widest font-display">
        {title}
      </span>
      {action && <div>{action}</div>}
    </div>
  );
}
