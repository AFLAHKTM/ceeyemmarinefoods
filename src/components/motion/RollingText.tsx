'use client';

import React from 'react';

interface RollingTextProps {
  text: string;
  className?: string;
  charByChar?: boolean;
}

export const RollingText: React.FC<RollingTextProps> = ({
  text,
  className = '',
  charByChar = true,
}) => {
  if (!charByChar) {
    return (
      <span className={`relative inline-flex overflow-hidden ${className}`}>
        <span className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
          {text}
        </span>
        <span className="absolute left-0 top-full inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
          {text}
        </span>
      </span>
    );
  }

  // Character-by-character kinetic wave roll
  return (
    <span className={`relative inline-flex overflow-hidden select-none ${className}`}>
      <span className="inline-flex">
        {text.split('').map((char, i) => (
          <span
            key={i}
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full"
            style={{
              transitionDelay: `${i * 0.018}s`,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
      <span className="absolute top-full left-0 inline-flex" aria-hidden="true">
        {text.split('').map((char, i) => (
          <span
            key={i}
            className="inline-block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full"
            style={{
              transitionDelay: `${i * 0.018}s`,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
};
