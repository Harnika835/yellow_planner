import React from 'react';
import './ReliefPattern.css';

/**
 * Reusable Wedding Bas-Relief Repeating Pattern Overlay
 * 
 * Can be placed inside ANY section or container with any background color!
 * 
 * Props:
 * - pattern ('floral' | 'swans'): Pattern variant (default: 'floral')
 * - opacity (number): Opacity from 0.0 to 1.0 (default: 0.08)
 * - size (number | string): Tile size in px or CSS units (default: 360)
 * - fade (boolean): Whether to feather the top and bottom edges (default: false)
 * - className (string): Optional extra CSS class
 * - style (object): Optional inline styles
 */
export default function ReliefPattern({
  pattern = 'floral',
  opacity = 0.08,
  size = 360,
  fade = false,
  className = '',
  style = {},
}) {
  const sizeValue = typeof size === 'number' ? `${size}px` : size;
  const patternClass = pattern === 'swans' ? 'relief-pattern-overlay--swans' : '';

  return (
    <div
      className={`relief-pattern-overlay ${patternClass} ${fade ? 'relief-pattern-overlay--fade' : ''} ${className}`}
      style={{
        opacity,
        backgroundSize: `${sizeValue} ${sizeValue}`,
        ...style,
      }}
      aria-hidden="true"
    />
  );
}
