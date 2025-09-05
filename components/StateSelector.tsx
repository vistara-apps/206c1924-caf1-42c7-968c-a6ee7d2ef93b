'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { US_STATES } from '@/lib/constants';

interface StateSelectorProps {
  selectedState: string;
  onStateChange: (state: string) => void;
  variant?: 'dropdown';
}

export function StateSelector({ 
  selectedState, 
  onStateChange, 
  variant = 'dropdown' 
}: StateSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);

  const selectedStateName = US_STATES.find(state => state.code === selectedState)?.name || 'Select State';

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-surface border border-gray-200 rounded-lg text-left hover:border-primary transition-colors duration-200"
      >
        <span className="text-text-primary">{selectedStateName}</span>
        <ChevronDown 
          size={20} 
          className={`text-text-secondary transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`} 
        />
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-surface border border-gray-200 rounded-lg shadow-modal max-h-60 overflow-y-auto z-50">
          {US_STATES.map((state) => (
            <button
              key={state.code}
              onClick={() => {
                onStateChange(state.code);
                setIsOpen(false);
              }}
              className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors duration-200 ${
                selectedState === state.code ? 'bg-primary/10 text-primary' : 'text-text-primary'
              }`}
            >
              {state.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
