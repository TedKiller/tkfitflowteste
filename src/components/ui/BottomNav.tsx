import React from 'react';
import { motion } from 'motion/react';

export interface NavTab {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface BottomNavProps {
  tabs: NavTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export default function BottomNav({ tabs, activeTab, onTabChange }: BottomNavProps) {
  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[92%] max-w-lg z-40 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full p-2.5 flex justify-between items-center shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
      {tabs.map((tab) => {
        const isSelected = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className="flex-1 flex flex-col items-center justify-center py-2 transition-all cursor-pointer relative"
            id={`bottom-tab-navigator-${tab.id}`}
          >
            <div
              className={`p-2 rounded-2xl transition-all duration-300 ${
                isSelected
                  ? 'text-cyan-400 bg-cyan-400/10 border border-cyan-400/20 scale-110 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.icon}
            </div>
            <span
              className={`text-[10px] mt-1 font-medium tracking-wide ${
                isSelected ? 'text-cyan-400 font-bold' : 'text-gray-500'
              }`}
            >
              {tab.label}
            </span>

            {/* Highlight bar underneath */}
            {isSelected && (
              <motion.div
                layoutId="bottom-nav-indicator"
                className="absolute bottom-0 w-8 h-1 bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
