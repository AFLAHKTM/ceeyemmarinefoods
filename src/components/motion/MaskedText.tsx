'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface MaskedTextProps {
  text: string;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  delay?: number;
  wordByWord?: boolean;
  charByChar?: boolean;
  highlightWords?: string[];
  highlightClass?: string;
  italicWords?: string[];
  animateOnMount?: boolean;
  trigger?: boolean;
}

export const MaskedText: React.FC<MaskedTextProps> = ({
  text,
  className = '',
  tag = 'h2',
  delay = 0,
  wordByWord = false,
  charByChar = false,
  highlightWords = [],
  highlightClass = 'text-bucks-orange',
  italicWords = [],
  animateOnMount = false,
  trigger,
}) => {
  const Component = tag as any;

  const getMotionProps = (d: number, rotate = 0) => {
    const initial = { y: '120%', rotateZ: rotate, opacity: 0 };
    const target = { y: '0%', rotateZ: 0, opacity: 1 };
    const transition = {
      duration: 0.65,
      delay: delay + d,
      ease: [0.215, 0.61, 0.355, 1],
    };

    if (trigger !== undefined) {
      return {
        initial,
        animate: trigger ? target : initial,
        transition,
      };
    }

    if (animateOnMount) {
      return {
        initial,
        animate: target,
        transition,
      };
    }

    return {
      initial,
      whileInView: target,
      viewport: { once: true, margin: '-5%' },
      transition,
    };
  };

  // Character-by-character reveal with words wrapped in overflow-hidden wrappers so they break naturally
  if (charByChar) {
    const words = text.split(' ');
    let charOffset = 0;

    return (
      <Component className={className}>
        {words.map((word, wordIdx) => {
          const isHighlighted = highlightWords.some(
            (hw) => hw.toLowerCase() === word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
          );
          const isItalic = italicWords.some(
            (iw) => iw.toLowerCase() === word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
          );

          const currentWordCharStart = charOffset;
          charOffset += word.length + 1;

          return (
            <span
              key={wordIdx}
              className={`inline-block whitespace-nowrap mr-[0.25em] align-top ${
                isHighlighted ? highlightClass : ''
              } ${isItalic ? 'italic' : ''}`}
            >
              {word.split('').map((char, charIdx) => {
                const totalIndex = currentWordCharStart + charIdx;
                return (
                  <span key={charIdx} className="inline-block overflow-hidden align-top">
                    <motion.span
                      {...getMotionProps(totalIndex * 0.02, 5)}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  </span>
                );
              })}
            </span>
          );
        })}
      </Component>
    );
  }

  // Word-by-word kinetic slide up
  if (wordByWord) {
    const words = text.split(' ');
    return (
      <Component className={className}>
        {words.map((word, idx) => {
          const isHighlighted = highlightWords.some(
            (hw) => hw.toLowerCase() === word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
          );
          const isItalic = italicWords.some(
            (iw) => iw.toLowerCase() === word.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
          );

          return (
            <span
              key={idx}
              className={`inline-block overflow-hidden mr-[0.28em] align-top ${
                isHighlighted ? highlightClass : ''
              } ${isItalic ? 'italic' : ''}`}
            >
              <motion.span
                {...getMotionProps(idx * 0.04, 3)}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          );
        })}
      </Component>
    );
  }

  // Entire line mask reveal
  return (
    <Component className={className}>
      <span className="inline-block overflow-hidden align-top w-full">
        <motion.span
          {...getMotionProps(0, 0)}
          className="inline-block w-full"
        >
          {text}
        </motion.span>
      </span>
    </Component>
  );
};
