// src/components/BrandLogo/BrandLogo.tsx
import React from 'react';
import logoMark from '../../assets/images/drivex-logo-mark.svg';
import './BrandLogo.css';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  theme?: 'auto' | 'light';
}

function BrandLogo({ size = 'md', showTagline = false, theme = 'auto' }: BrandLogoProps) {
  const themeClass = theme === 'light' ? 'theme-light' : '';

  return (
    <span className={`brand-logo ${size} ${themeClass}`}>
      <img src={logoMark} alt="DriveX Logo" className="brand-logo-mark" />
      <span className="brand-logo-text-group">
        <span className="brand-logo-wordmark">
          Drive<span className="brand-logo-x">X</span>
        </span>
        {showTagline && <span className="brand-logo-tagline">Self-Drive</span>}
      </span>
    </span>
  );
}

export default BrandLogo;
