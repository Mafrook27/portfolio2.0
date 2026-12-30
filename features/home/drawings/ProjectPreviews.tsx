import React from 'react';

// Small drawn screens for the project cards. They show what each app does,
// in place of a screenshot. Still pictures, so they cost nothing while scrolling.

const INK = '#1E2340';
const SOFT = '#9AA3B5';
const GREEN = '#11875A';
const PINK = '#DB4B7F';

// HTML Form Editor: blocks on the left, a page on the right, one block being dragged onto it.
export const EditorPreview: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 320 200" fill="none" className="block h-full w-full">
    <rect x="12" y="12" width="296" height="176" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
    <path d="M12 34 H308" stroke={INK} strokeWidth="1.2" opacity=".5" />
    <circle cx="26" cy="23" r="3" fill={PINK} opacity=".7" />
    <circle cx="37" cy="23" r="3" fill="#F6DE9E" />
    <circle cx="48" cy="23" r="3" fill="#96E4C8" />

    {/* Block list */}
    <path d="M92 34 V188" stroke={INK} strokeWidth="1.2" opacity=".35" />
    {[48, 74, 100, 126].map((y) => (
      <g key={y}>
        <rect x="22" y={y} width="60" height="18" rx="4" fill="#F3EEE9" stroke={INK} strokeWidth="1.1" />
        <path d={`M30 ${y + 9} h28`} stroke={SOFT} strokeWidth="2" strokeLinecap="round" />
      </g>
    ))}

    {/* The page being built */}
    <rect x="110" y="46" width="182" height="130" rx="4" fill="#FFFCF4" stroke={INK} strokeWidth="1.1" />
    <path d="M124 62 h80" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <path d="M124 76 h140 M124 86 h120" stroke={SOFT} strokeWidth="2" strokeLinecap="round" />
    <rect x="124" y="98" width="154" height="20" rx="4" stroke={GREEN} strokeWidth="1.3" />
    <rect
      x="124"
      y="126"
      width="154"
      height="20"
      rx="4"
      stroke={GREEN}
      strokeWidth="1.3"
      strokeDasharray="4 3"
    />
    <rect x="124" y="154" width="56" height="14" rx="7" fill={GREEN} />

    {/* Block on its way, with the cursor */}
    <g transform="rotate(-4 200 124)">
      <rect x="168" y="116" width="66" height="18" rx="4" fill="#FFFFFF" stroke={PINK} strokeWidth="1.4" />
      <path d="M176 125 h34" stroke={PINK} strokeWidth="2" strokeLinecap="round" opacity=".6" />
    </g>
    <path
      d="M226 128 l0 13 l3.4 -3.1 l2.6 5.2 l2.3 -1.1 l-2.6 -5 l4.6 -.4 z"
      fill="#FFFFFF"
      stroke={INK}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  </svg>
);

// AccessVault: a list of saved logins with hidden passwords, a role badge and a lock.
export const VaultPreview: React.FC = () => (
  <svg aria-hidden="true" viewBox="0 0 320 200" fill="none" className="block h-full w-full">
    <rect x="12" y="12" width="296" height="176" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
    <path d="M12 34 H308" stroke={INK} strokeWidth="1.2" opacity=".5" />
    <path d="M26 23 h46" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <rect x="236" y="17" width="58" height="12" rx="6" fill="rgba(17,135,90,0.14)" />
    <path d="M246 23 h38" stroke={GREEN} strokeWidth="2" strokeLinecap="round" />

    {[50, 84, 118].map((y, row) => (
      <g key={y}>
        <rect x="26" y={y} width="268" height="26" rx="5" fill="#FFFCF4" stroke={INK} strokeWidth="1.1" />
        <circle
          cx="40"
          cy={y + 13}
          r="6"
          fill={row === 1 ? '#F8C2D0' : '#96E4C8'}
          stroke={INK}
          strokeWidth="1"
        />
        <path d={`M54 ${y + 10} h54`} stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <path d={`M54 ${y + 17} h34`} stroke={SOFT} strokeWidth="1.6" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5].map((dot) => (
          <circle key={dot} cx={170 + dot * 9} cy={y + 13} r="2.4" fill={INK} opacity=".7" />
        ))}
        <rect x="248" y={y + 6} width="34" height="14" rx="4" stroke={INK} strokeWidth="1" opacity=".5" />
      </g>
    ))}

    {/* Audit log line and the lock */}
    <path d="M26 162 h120" stroke={SOFT} strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 4" />
    <g transform="translate(262 150)">
      <rect x="0" y="10" width="24" height="20" rx="4" fill={GREEN} stroke={INK} strokeWidth="1.3" />
      <path d="M5 10 V5 a7 7 0 0 1 14 0 V10" stroke={INK} strokeWidth="1.6" />
      <circle cx="12" cy="19" r="2.2" fill="#FFFFFF" />
    </g>
  </svg>
);
