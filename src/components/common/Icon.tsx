"use client";
import React from 'react';

interface IconProps {
  name: string;
  className?: string;
  type?: 'material' | 'header' | 'files';
}

export default function Icon({ name, className = '', type = 'material' }: IconProps) {
  // 1. GOOGLE MATERIAL SYMBOLS AUTOMATIZADO
  if (type === 'material') {
    return (
      <span className={`material-symbols-rounded ${className} select-none`}>
        {name}
      </span>
    );
  }

  // 2. ICONOS PERSONALIZADOS DE PRODUCTO/IA (SVG directos)
  if (type === 'header') {
    if (name === 'ia') {
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className} strokeWidth="1.5">
          <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
          <path d="M12 16a4 4 0 100-8 4 4 0 000 8z" />
          <path d="M12 8v8M8 12h8" />
        </svg>
      );
    }
    if (name === 'riesgos') {
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className} strokeWidth="1.5">
          <path d="M12 9v4m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 17c-.77 1.333.192 3 1.732 3z" />
        </svg>
      );
    }
  }

  if (type === 'files') {
    if (name === 'logo_cpa') {
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2L4.5 20.29l.71.71L12 18l6.79 3 .71-.71z" />
        </svg>
      );
    }
  }

  return null;
}