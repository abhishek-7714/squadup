import React from 'react';
import { Check } from 'lucide-react';
import type { Sport } from '../types';
import { SPORTS } from '../lib/sports';

interface SportSelectorProps {
  selected: Sport | null;
  onChange: (sport: Sport) => void;
}

export const SportSelector: React.FC<SportSelectorProps> = ({ selected, onChange }) => {
  return (
    <div className="grid grid-cols-5 gap-2">
      {SPORTS.map((sport) => {
        const isSelected = selected === sport.id;
        return (
          <button
            key={sport.id}
            onClick={() => onChange(sport.id)}
            className="flex flex-col items-center gap-1.5 p-2 rounded-2xl transition-all duration-200 active:scale-90 cursor-pointer"
            style={
              isSelected
                ? {
                    background: `${sport.color}22`,
                    border: `1.5px solid ${sport.color}55`,
                    boxShadow: `0 4px 16px ${sport.color}25`,
                  }
                : {
                    background: 'rgba(255,255,255,0.04)',
                    border: '1.5px solid rgba(255,255,255,0.07)',
                  }
            }
          >
            <div
              className="sport-icon w-10 h-10 relative"
              style={{ background: isSelected ? sport.gradient : 'rgba(255,255,255,0.08)', borderRadius: 12 }}
            >
              <span style={{ fontSize: 9, fontWeight: 800, color: isSelected ? '#fff' : '#475569' }}>
                {sport.abbr}
              </span>
              {isSelected && (
                <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center"
                  style={{ background: sport.color }}>
                  <Check size={8} color="#fff" strokeWidth={3} />
                </div>
              )}
            </div>
            <span
              className="text-[10px] font-medium text-center leading-tight"
              style={{ color: isSelected ? sport.color : '#64748B' }}
            >
              {sport.label.split(' ')[0]}
            </span>
          </button>
        );
      })}
    </div>
  );
};
