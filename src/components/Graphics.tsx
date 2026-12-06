import React, { useState } from 'react';
import { Activity } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  priority = false,
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#FAF8F6] border border-[#E8E3E0] text-[#5D5557] p-6 text-center ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-10 h-10 flex items-center justify-center border border-[#E8E3E0] bg-white text-[#F44708] mb-3">
          <Activity className="w-5 h-5" aria-hidden="true" />
        </div>
        <p className="text-sm font-medium text-[#0B060D]">{fallbackTitle || 'Veyra Diagnostics'}</p>
        <p className="text-xs text-[#5D5557] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F2EEEB] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
};

export const EcgWaveDivider: React.FC<{ dark?: boolean; className?: string }> = ({
  dark = false,
  className = '',
}) => (
  <svg
    viewBox="0 0 1200 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`w-full h-10 md:h-12 ${className}`}
    aria-hidden="true"
  >
    <path
      d="M0 32H340L364 32L376 18L390 48L406 8L422 56L436 28L450 32H740L762 32L774 20L788 46L802 10L818 54L832 28L844 32H1200"
      stroke={dark ? 'rgba(255, 230, 167, 0.28)' : 'rgba(93, 85, 87, 0.22)'}
      strokeWidth="1.25"
    />
    <path
      d="M340 32L364 32L376 18L390 48L406 8L422 56L436 28L450 32H740L762 32L774 20L788 46L802 10L818 54L832 28L844 32"
      stroke="#F44708"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="animate-ecg-trace"
    />
  </svg>
);

export const ScanArcGraphic: React.FC<{ className?: string; tone?: 'light' | 'dark' }> = ({
  className = '',
  tone = 'light',
}) => {
  const strokeMain = tone === 'dark' ? 'rgba(255, 230, 167, 0.25)' : 'rgba(11, 6, 13, 0.14)';
  const strokeAccent = '#F44708';
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="120" cy="120" r="108" stroke={strokeMain} strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="120" cy="120" r="78" stroke={strokeMain} strokeWidth="1" />
      <path
        d="M120 42 A78 78 0 0 1 198 120"
        stroke={strokeAccent}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="120" cy="120" r="46" stroke={strokeMain} strokeWidth="1" strokeDasharray="2 4" />
      <line x1="120" y1="6" x2="120" y2="26" stroke={strokeMain} strokeWidth="1" />
      <line x1="120" y1="214" x2="120" y2="234" stroke={strokeMain} strokeWidth="1" />
      <line x1="6" y1="120" x2="26" y2="120" stroke={strokeMain} strokeWidth="1" />
      <line x1="214" y1="120" x2="234" y2="120" stroke={strokeMain} strokeWidth="1" />
      <circle cx="198" cy="120" r="3.5" fill={strokeAccent} />
    </svg>
  );
};

export const MolecularLineGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 220 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M28 70L68 38L124 54L164 26L194 64L154 106L98 96L68 38"
      stroke="rgba(11, 6, 13, 0.22)"
      strokeWidth="1.2"
    />
    <path d="M124 54L154 106" stroke="#F44708" strokeWidth="1.5" strokeDasharray="3 3" />
    <circle cx="28" cy="70" r="5" fill="#FFE6A7" stroke="#0B060D" strokeWidth="1.2" />
    <circle cx="68" cy="38" r="6" fill="#FFFFFF" stroke="#0B060D" strokeWidth="1.2" />
    <circle cx="124" cy="54" r="7" fill="#F44708" />
    <circle cx="164" cy="26" r="4.5" fill="#FFFFFF" stroke="#0B060D" strokeWidth="1.2" />
    <circle cx="194" cy="64" r="5" fill="#FFE6A7" stroke="#0B060D" strokeWidth="1.2" />
    <circle cx="154" cy="106" r="6" fill="#FFFFFF" stroke="#0B060D" strokeWidth="1.2" />
    <circle cx="98" cy="96" r="4.5" fill="#0B060D" />
  </svg>
);

export const UltrasoundWavesGraphic: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M90 14L44 106H136L90 14Z" stroke="rgba(255, 230, 167, 0.25)" strokeWidth="1" />
    <path d="M68 48C81 40 99 40 112 48" stroke="#F44708" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M58 68C77 56 103 56 122 68" stroke="#FFE6A7" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M48 88C74 73 106 73 132 88" stroke="rgba(255, 230, 167, 0.45)" strokeWidth="1.2" strokeLinecap="round" />
    <rect x="81" y="6" width="18" height="10" rx="2" fill="#F44708" />
  </svg>
);

export const ServiceMiniGlyph: React.FC<{ slug: string; active?: boolean }> = ({
  slug,
  active = false,
}) => {
  const stroke = active ? '#F44708' : '#0B060D';
  switch (slug) {
    case 'blood-labs':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path d="M18 5C18 5 9 15.5 9 21.5C9 26.5 13 30.5 18 30.5C23 30.5 27 26.5 27 21.5C27 15.5 18 5 18 5Z" stroke={stroke} strokeWidth="1.6" />
          <path d="M14 22.5C14.8 24.5 16.5 25.8 18.8 26" stroke="#F44708" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'ultrasound':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <rect x="13" y="6" width="10" height="5" rx="1.5" stroke={stroke} strokeWidth="1.6" />
          <path d="M12 16C15.5 13.5 20.5 13.5 24 16" stroke="#F44708" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M9 22C14.5 18.5 21.5 18.5 27 22" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6 28C13.5 23.5 22.5 23.5 30 28" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'x-ray':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <rect x="6" y="6" width="24" height="24" rx="2" stroke={stroke} strokeWidth="1.6" />
          <line x1="18" y1="10" x2="18" y2="26" stroke="#F44708" strokeWidth="1.6" />
          <path d="M12 14H24M11 18H25M12 22H24" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'ecg':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path d="M4 19H11L14 12L18 26L22 9L25 19H32" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="22" cy="9" r="2" fill="#F44708" />
        </svg>
      );
    case 'tmt':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <path d="M6 26L28 21" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M25 21L28 11H31" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9 17H13L15 13L17.5 20L19.5 15H22" stroke="#F44708" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="10" cy="27.5" r="2" stroke={stroke} strokeWidth="1.4" />
          <circle cx="25" cy="24" r="2" stroke={stroke} strokeWidth="1.4" />
        </svg>
      );
    case 'health-packages':
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <rect x="8" y="6" width="20" height="24" rx="2" stroke={stroke} strokeWidth="1.6" />
          <path d="M13 13H23M13 18H23M13 23H19" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M21.5 23L23.2 24.7L26.5 21" stroke="#F44708" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" fill="none" className="w-8 h-8" aria-hidden="true">
          <circle cx="18" cy="12" r="5" stroke={stroke} strokeWidth="1.6" />
          <path d="M8 29C9.5 23.5 13.4 20.5 18 20.5C22.6 20.5 26.5 23.5 28 29" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M26 9V15M23 12H29" stroke="#F44708" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
};
