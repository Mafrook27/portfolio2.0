import React from 'react';
import './serviceDrawings.css';

// build, connect, fix, run: one small drawing per service card.

export const BuildDrawing: React.FC = () => (
  <svg
    aria-hidden="true"
    className="service-drawing"
    viewBox="0 0 76 52"
    fill="none"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <path
      className="svc-build-1"
      pathLength="1"
      style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
      d="M8 4 H68 V44 H8 Z"
      stroke="#DB4B7F"
      strokeWidth="1.7"
      strokeLinejoin="round"
    />
    <path
      className="svc-build-2"
      d="M11 7 L65 6.4 L66 13 L10.6 13.6 Z"
      fill="rgba(219,75,127,0.22)"
      stroke="#DB4B7F"
      strokeWidth=".9"
      strokeLinejoin="round"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    />
    <path
      className="svc-build-3"
      d="M15 17 L35.5 16.4 L36 31 L14.4 31.6 Z"
      fill="rgba(219,75,127,0.16)"
      stroke="#DB4B7F"
      strokeWidth=".9"
      strokeLinejoin="round"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    />
    <path
      className="svc-build-4"
      d="M39.5 17.6 L62 17 L61.4 21.6 L40 22 Z"
      fill="rgba(219,75,127,0.55)"
      stroke="#DB4B7F"
      strokeWidth=".9"
      strokeLinejoin="round"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    />
    <path
      className="svc-build-5"
      d="M39.6 24.6 L54.4 24 L54 28.4 L40 28.8 Z"
      fill="rgba(219,75,127,0.32)"
      stroke="#DB4B7F"
      strokeWidth=".9"
      strokeLinejoin="round"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    />
    <path
      className="svc-build-6"
      d="M45.6 33 L61.4 32.6 L61 40 L46 40.4 Z"
      fill="#DB4B7F"
      stroke="#DB4B7F"
      strokeWidth=".9"
      strokeLinejoin="round"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    />
    <circle
      className="svc-build-flow-1"
      cx="53.5"
      cy="36.5"
      r="6"
      stroke="#DB4B7F"
      strokeWidth="1.2"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    />
    <g className="svc-build-7" style={{ opacity: '0' }}>
      <g className="svc-build-loop-1" style={{ transformBox: 'fill-box', transformOrigin: 'top left' }}>
        <path
          d="M54 36 l0 9 l2.4 -2.2 l1.8 3.6 l1.6 -.8 l-1.8 -3.4 l3.2 -.3 z"
          fill="#FFFFFF"
          stroke="#1E2340"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
      </g>
    </g>
  </svg>
);

export const ConnectDrawing: React.FC = () => (
  <svg
    aria-hidden="true"
    className="service-drawing"
    viewBox="0 0 76 52"
    fill="none"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <path
      className="svc-connect-2"
      pathLength="1"
      style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
      d="M38 27 C 30 27, 22 20, 13 13"
      stroke="#1E2340"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      className="svc-connect-3"
      pathLength="1"
      style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
      d="M38 27 C 46 27, 54 20, 63 13"
      stroke="#1E2340"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      className="svc-connect-4"
      pathLength="1"
      style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
      d="M38 27 C 34 33, 42 38, 38 43"
      stroke="#1E2340"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <g
      className="svc-connect-5"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    >
      <g className="svc-connect-loop-1" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <circle cx="8" cy="9" r="3.6" fill="#FFFFFF" stroke="#1E2340" strokeWidth="1.4" />
        <circle cx="8" cy="9" r="1.1" fill="#1E2340" />
        <path
          d="M10.6 11.6 L16 17 M13.6 14.6 l1.8 -1.8 M15.2 16.2 l1.6 -1.6"
          stroke="#1E2340"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </g>
    </g>
    <g
      className="svc-connect-6"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    >
      <g className="svc-connect-loop-2" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <path
          d="M58 4 H74 Q75.5 4 75.5 5.5 V13 Q75.5 14.5 74 14.5 H63 L59.5 18 V14.5 H58 Q56.5 14.5 56.5 13 V5.5 Q56.5 4 58 4 Z"
          fill="#FFFFFF"
          stroke="#1E2340"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path d="M60 8 h12 M60 11 h8" stroke="#4A4F68" strokeWidth="1.1" strokeLinecap="round" />
      </g>
    </g>
    <g
      className="svc-connect-7"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    >
      <g className="svc-connect-loop-3" style={{ transformBox: 'fill-box', transformOrigin: 'center' }}>
        <rect
          x="30"
          y="42"
          width="16"
          height="10.5"
          rx="1.6"
          fill="#FFFFFF"
          stroke="#1E2340"
          strokeWidth="1.3"
        />
        <path d="M30.5 43 L38 48.6 L45.5 43" stroke="#1E2340" strokeWidth="1.2" strokeLinejoin="round" />
      </g>
    </g>
    <rect
      className="svc-connect-flow-1"
      x="35.5"
      y="25.2"
      width="5"
      height="3.6"
      rx="1"
      fill="#DB4B7F"
      style={{ opacity: '0' }}
    />
    <rect
      className="svc-connect-flow-2"
      x="35.5"
      y="25.2"
      width="5"
      height="3.6"
      rx="1"
      fill="#DB4B7F"
      style={{ opacity: '0' }}
    />
    <rect
      className="svc-connect-flow-3"
      x="35.5"
      y="25.2"
      width="5"
      height="3.6"
      rx="1"
      fill="#DB4B7F"
      style={{ opacity: '0' }}
    />
    <text
      className="svc-connect-5"
      x="13"
      y="25"
      textAnchor="middle"
      fontSize="5.2"
      fontFamily="Sora, sans-serif"
      fontWeight="700"
      fill="#4A4F68"
      style={{ opacity: '0' }}
    >
      login
    </text>
    <text
      className="svc-connect-6"
      x="66"
      y="24"
      textAnchor="middle"
      fontSize="5.2"
      fontFamily="Sora, sans-serif"
      fontWeight="700"
      fill="#4A4F68"
      style={{ opacity: '0' }}
    >
      sms
    </text>
    <text
      className="svc-connect-7"
      x="53"
      y="49"
      textAnchor="middle"
      fontSize="5.2"
      fontFamily="Sora, sans-serif"
      fontWeight="700"
      fill="#4A4F68"
      style={{ opacity: '0' }}
    >
      email
    </text>
    <g
      className="svc-connect-1"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    >
      <rect x="31.5" y="21" width="13" height="12" rx="3" fill="#11875A" stroke="#1E2340" strokeWidth="1.5" />
      <path d="M36 25 v4 M40 25 v4" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  </svg>
);

export const FixDrawing: React.FC = () => (
  <svg
    aria-hidden="true"
    className="service-drawing"
    viewBox="0 0 76 52"
    fill="none"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <g className="svc-fix-loop-1" style={{ transformBox: 'view-box', transformOrigin: '26px 28px' }}>
      <g className="svc-fix-3" style={{ transformBox: 'view-box', transformOrigin: '26px 28px' }}>
        <path
          className="svc-fix-1"
          pathLength="1"
          style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
          d="M36.00 28.00 L38.01 30.12 L37.46 32.17 L34.66 33.00 L33.66 34.43 L33.84 37.35 L32.10 38.57 L29.42 37.40 L27.74 37.85 L26.00 40.20 L23.88 40.01 L22.58 37.40 L21.00 36.66 L18.16 37.35 L16.65 35.84 L17.34 33.00 L16.60 31.42 L13.99 30.12 L13.80 28.00 L16.15 26.26 L16.60 24.58 L15.43 21.90 L16.65 20.16 L19.57 20.34 L21.00 19.34 L21.83 16.54 L23.88 15.99 L26.00 18.00 L27.74 18.15 L30.17 16.54 L32.10 17.43 L32.43 20.34 L33.66 21.57 L36.57 21.90 L37.46 23.83 L35.85 26.26 Z"
          stroke="#17A07F"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="28" r="3" stroke="#17A07F" strokeWidth="1.4" />
      </g>
    </g>
    <g className="svc-fix-loop-2" style={{ transformBox: 'view-box', transformOrigin: '47.5px 25px' }}>
      <path
        className="svc-fix-2"
        pathLength="1"
        style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
        d="M54.90 25.00 L56.66 27.09 L55.97 29.08 L53.29 29.61 L52.11 30.79 L51.58 33.47 L49.59 34.16 L47.50 32.40 L45.85 32.21 L43.42 33.47 L41.64 32.35 L41.71 29.61 L40.83 28.21 L38.34 27.09 L38.10 25.00 L40.29 23.35 L40.83 21.79 L40.15 19.14 L41.64 17.65 L44.29 18.33 L45.85 17.79 L47.50 15.60 L49.59 15.84 L50.71 18.33 L52.11 19.21 L54.85 19.14 L55.97 20.92 L54.71 23.35 Z"
        stroke="#1E2340"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="47.5" cy="25" r="2.2" stroke="#1E2340" strokeWidth="1.3" />
    </g>
    <g
      className="svc-fix-4 rmh"
      style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
    >
      <path
        d="M35.2 21.5 c 1.5 -2.2, 4.2 -1.8, 4.6 .2 c .4 2.2, -1.6 3.6, -3.4 3 c -1.4 -.5, -2 -1.8, -1.2 -3.2 z"
        fill="#C9B9A6"
        stroke="#7A6A5A"
        strokeWidth="1"
      />
    </g>
    <g className="svc-fix-5 rmh" style={{ opacity: '0' }}>
      <path d="M39 17 l3 -3 M41.5 19.5 l3.2 -2.6" stroke="#1E2340" strokeWidth="1.5" strokeLinecap="round" />
    </g>
    <path
      className="svc-fix-7 rmh"
      d="M58.0 30 h6"
      stroke="#11875A"
      strokeWidth="1.3"
      strokeLinecap="round"
      style={{ opacity: '0' }}
    />
    <path
      className="svc-fix-8 rmh"
      d="M59.5 34 h6"
      stroke="#11875A"
      strokeWidth="1.3"
      strokeLinecap="round"
      style={{ opacity: '0' }}
    />
    <path
      className="svc-fix-9 rmh"
      d="M61.0 38 h6"
      stroke="#11875A"
      strokeWidth="1.3"
      strokeLinecap="round"
      style={{ opacity: '0' }}
    />
    <g className="svc-fix-6" style={{ opacity: '0' }}>
      <circle cx="64" cy="12" r="2" fill="#11875A" />
    </g>
  </svg>
);

export const RunDrawing: React.FC = () => (
  <svg
    aria-hidden="true"
    className="service-drawing"
    viewBox="0 0 76 52"
    fill="none"
    style={{ display: 'block', overflow: 'visible' }}
  >
    <defs>
      <clipPath id="ssky10">
        <rect x="38" y="0" width="38" height="36" />
      </clipPath>
    </defs>
    <g className="svc-run-6" style={{ opacity: '0' }} clipPath="url(#ssky10)">
      <g className="svc-run-loop-1">
        <circle cx="58" cy="17" r="5.5" fill="rgba(240,180,60,0.25)" stroke="#E0A13A" strokeWidth="1.4" />
        <path
          d="M58 7.5 v-2.5 M66.5 17 h2.5 M49.5 17 h-2.5 M64 11 l1.8 -1.8 M52 11 l-1.8 -1.8"
          stroke="#E0A13A"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
      <g className="svc-run-loop-2">
        <path
          d="M66 10.5 a6 6 0 1 0 4.5 9.5 a4.6 4.6 0 1 1 -4.5 -9.5 z"
          fill="#EEF0F6"
          stroke="#1E2340"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </g>
      <g className="svc-run-flow-1" style={{ opacity: '0' }} fill="#1E2340">
        <circle cx="46" cy="9" r=".9" />
        <circle cx="52" cy="5" r=".7" />
        <circle cx="73" cy="6" r=".8" />
      </g>
    </g>
    <path
      className="svc-run-3"
      pathLength="1"
      style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
      d="M38 36 H76"
      stroke="#4A4F68"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <path
      className="svc-run-1"
      pathLength="1"
      style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
      d="M10 10 H34 V46 H10 Z"
      stroke="#11875A"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      className="svc-run-2"
      pathLength="1"
      style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
      d="M10 22 H34 M10 34 H34"
      stroke="#11875A"
      strokeWidth="1.3"
    />
    <g stroke="#11875A" strokeWidth="1.3" strokeLinecap="round" opacity=".45">
      <path d="M14 16 h9 M14 28 h9 M14 40 h9" />
    </g>
    <g className="svc-run-4" style={{ opacity: '0' }}>
      <circle
        className="svc-run-flow-2"
        cx="28.5"
        cy="16"
        r="3"
        fill="#11875A"
        style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}
      />
      <circle cx="28.5" cy="16" r="1.9" fill="#11875A" />
      <circle cx="28.5" cy="28" r="1.9" fill="#11875A" opacity=".6" />
      <circle cx="28.5" cy="40" r="1.9" fill="#11875A" opacity=".6" />
    </g>
    <g className="svc-run-5" style={{ transformBox: 'fill-box', transformOrigin: 'center', opacity: '0' }}>
      <rect x="4" y="1" width="18" height="8" rx="3" fill="rgba(17,135,90,0.14)" />
      <text
        x="13"
        y="7"
        textAnchor="middle"
        fontSize="5.6"
        fontFamily="Sora, sans-serif"
        fontWeight="800"
        fill="#11875A"
      >
        live
      </text>
    </g>
  </svg>
);
