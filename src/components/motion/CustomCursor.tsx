'use client';

import React, { useEffect, useState, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';

export const CustomCursor: React.FC = () => {
  const pathname = usePathname();
  const isErp =
    pathname?.startsWith('/erp') ||
    pathname?.startsWith('/partnership') ||
    pathname?.startsWith('/founder') ||
    pathname?.startsWith('/partner');
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [cursorVariant, setCursorVariant] = useState<'default' | 'hover' | 'text' | 'drag'>('default');
  const [isVisible, setIsVisible] = useState(false);
  const isTouchDevice = useRef(false);

  useEffect(() => {
    if (isErp) return;
    // Detect touch device or reduced motion
    if (
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      isTouchDevice.current = true;
      return;
    }

    const handleMouseMove = (e: MouseEvent) => {
      setIsVisible(true);
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Check for custom cursor attribute
      const cursorAttrElement = target.closest('[data-cursor]') as HTMLElement | null;
      if (cursorAttrElement) {
        const text = cursorAttrElement.getAttribute('data-cursor') || '';
        setCursorText(text);
        setCursorVariant(text.toLowerCase() === 'drag' ? 'drag' : 'text');
        return;
      }

      // Check for interactive elements
      const isInteractive = target.closest('button, a, input, select, textarea, [role="button"]');
      if (isInteractive) {
        setCursorVariant('hover');
        setCursorText('');
        return;
      }

      setCursorVariant('default');
      setCursorText('');
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isErp]);

  if (isErp || isTouchDevice.current || !isVisible) return null;

  return (
    <>
      {/* Small Lead Dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] w-2.5 h-2.5 rounded-full bg-bucks-orange shadow-[0_0_12px_#D4A853]"
        animate={{
          x: mousePosition.x - 5,
          y: mousePosition.y - 5,
          opacity: cursorVariant === 'text' || cursorVariant === 'drag' ? 0 : 1,
        }}
        transition={{ type: 'spring', damping: 40, stiffness: 450, mass: 0.1 }}
      />

      {/* Trailing Outer Ring / Pill */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full flex items-center justify-center font-mono font-bold text-[10px] tracking-widest uppercase"
        animate={{
          x: cursorVariant === 'text' || cursorVariant === 'drag'
            ? mousePosition.x - 38
            : cursorVariant === 'hover'
            ? mousePosition.x - 24
            : mousePosition.x - 16,
          y: cursorVariant === 'text' || cursorVariant === 'drag'
            ? mousePosition.y - 18
            : cursorVariant === 'hover'
            ? mousePosition.y - 24
            : mousePosition.y - 16,
          width: cursorVariant === 'text' || cursorVariant === 'drag'
            ? 76
            : cursorVariant === 'hover'
            ? 48
            : 32,
          height: cursorVariant === 'text' || cursorVariant === 'drag'
            ? 36
            : cursorVariant === 'hover'
            ? 48
            : 32,
          backgroundColor:
            cursorVariant === 'text' || cursorVariant === 'drag'
              ? 'rgba(9, 9, 11, 0.95)'
              : cursorVariant === 'hover'
              ? 'rgba(212, 168, 83, 0.16)'
              : 'transparent',
          borderColor:
            cursorVariant === 'text' || cursorVariant === 'drag'
              ? '#D4A853'
              : cursorVariant === 'hover'
              ? '#D4A853'
              : 'rgba(244, 239, 230, 0.45)',
          borderWidth: cursorVariant === 'hover' ? '2px' : '1px',
          color: '#F4EFE6',
          boxShadow:
            cursorVariant === 'text' || cursorVariant === 'drag'
              ? '0 10px 25px rgba(0, 0, 0, 0.85), 0 0 15px rgba(212, 168, 83, 0.35)'
              : 'none',
        }}
        transition={{ type: 'spring', damping: 28, stiffness: 300, mass: 0.2 }}
      >
        {cursorText && (
          <span className="text-bucks-orange select-none">
            {cursorText}
          </span>
        )}
      </motion.div>
    </>
  );
};
