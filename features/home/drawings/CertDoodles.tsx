import React from 'react';
import './certDoodles.css';

// One small pen drawing per certificate, in the same order as certifications.json.

const CodeBracesDoodle: React.FC = () => (
  <svg aria-hidden="true" width="64" height="48" viewBox="0 0 64 48" fill="none">
    <path
      className="cert-ghost"
      d="M26 10 C 20 10, 21 15, 21 19 C 21 22, 19 24, 16 24 C 19 24, 21 26, 21 29 C 21 33, 20 38, 26 38"
      stroke="#DB4B7F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity=".16"
    />
    <path
      className="cert-dw"
      pathLength="1"
      d="M26 10 C 20 10, 21 15, 21 19 C 21 22, 19 24, 16 24 C 19 24, 21 26, 21 29 C 21 33, 20 38, 26 38"
      stroke="#DB4B7F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ animationDelay: '0.3s', animationDuration: '0.7s' }}
    />
    <path
      className="cert-ghost"
      d="M38 10 C 44 10, 43 15, 43 19 C 43 22, 45 24, 48 24 C 45 24, 43 26, 43 29 C 43 33, 44 38, 38 38"
      stroke="#DB4B7F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity=".16"
    />
    <path
      className="cert-dw"
      pathLength="1"
      d="M38 10 C 44 10, 43 15, 43 19 C 43 22, 45 24, 48 24 C 45 24, 43 26, 43 29 C 43 33, 44 38, 38 38"
      stroke="#DB4B7F"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ animationDelay: '0.65s', animationDuration: '0.7s' }}
    />
    <circle className="cert-pop" cx="32" cy="24" r="2.2" fill="#DB4B7F" style={{ animationDelay: '1.2s' }} />
  </svg>
);

const CloudDoodle: React.FC = () => (
  <svg aria-hidden="true" width="64" height="48" viewBox="0 0 64 48" fill="none">
    <path
      className="cert-ghost"
      d="M18 38 C 9.5 38, 8.5 26.5, 16.5 25.5 C 16 16.5, 28 13, 32.5 20 C 36.5 12.5, 50 15, 48.5 25.5 C 56.5 26, 56 38, 47.5 38 Z"
      stroke="#1E2340"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity=".16"
    />
    <path
      className="cert-dw"
      pathLength="1"
      d="M18 38 C 9.5 38, 8.5 26.5, 16.5 25.5 C 16 16.5, 28 13, 32.5 20 C 36.5 12.5, 50 15, 48.5 25.5 C 56.5 26, 56 38, 47.5 38 Z"
      stroke="#1E2340"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ animationDelay: '0.8s', animationDuration: '1.0s' }}
    />
  </svg>
);

const LaptopDoodle: React.FC = () => (
  <span style={{ position: 'relative', display: 'block', width: '64px', height: '48px' }}>
    <svg
      aria-hidden="true"
      width="64"
      height="48"
      viewBox="0 0 64 48"
      fill="none"
      style={{ position: 'absolute', inset: '0' }}
    >
      <g className="cert-squeeze" style={{ animationDelay: '2.5s', transformOrigin: '32px 24px' }}>
        <path
          className="cert-ghost"
          d="M15 11 H49 V32 H15 Z"
          stroke="#17A07F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity=".16"
        />
        <path
          className="cert-dw"
          pathLength="1"
          d="M15 11 H49 V32 H15 Z"
          stroke="#17A07F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ animationDelay: '1.3s', animationDuration: '0.7s' }}
        />
      </g>
      <g className="cert-base" style={{ animationDelay: '2.5s' }}>
        <path
          className="cert-ghost"
          d="M9 37 H55"
          stroke="#17A07F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity=".16"
        />
        <path
          className="cert-dw"
          pathLength="1"
          d="M9 37 H55"
          stroke="#17A07F"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ animationDelay: '1.85s', animationDuration: '0.35s' }}
        />
      </g>
      <g className="cert-notch" style={{ animationDelay: '2.5s' }}>
        <path d="M30 34.5 h4" stroke="#17A07F" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  </span>
);

const HalfCloudDoodle: React.FC = () => (
  <span style={{ position: 'relative', display: 'block', width: '64px', height: '48px' }}>
    <svg
      aria-hidden="true"
      width="64"
      height="48"
      viewBox="0 0 64 48"
      fill="none"
      style={{ position: 'absolute', inset: '0' }}
    >
      <path
        d="M18 38 C 9.5 38, 8.5 26.5, 16.5 25.5 C 16 16.5, 28 13, 32.5 20 C 36.5 12.5, 50 15, 48.5 25.5 C 56.5 26, 56 38, 47.5 38 Z"
        stroke="rgba(74,79,104,0.18)"
        strokeWidth="1.4"
        strokeDasharray="2 3"
      />
      <path
        className="cert-half"
        pathLength="1"
        d="M18 38 C 9.5 38, 8.5 26.5, 16.5 25.5 C 16 16.5, 28 13, 32.5 20 C 36.5 12.5, 50 15, 48.5 25.5 C 56.5 26, 56 38, 47.5 38 Z"
        stroke="#4A4F68"
        strokeWidth="2"
        strokeLinecap="round"
        style={{ animationDelay: '1.8s' }}
      />
    </svg>
    <span
      className="cert-halfpen"
      style={{
        position: 'absolute',
        left: '0',
        top: '0',
        width: '0',
        height: '0',
        offsetPath:
          "path('M18 38 C 9.5 38, 8.5 26.5, 16.5 25.5 C 16 16.5, 28 13, 32.5 20 C 36.5 12.5, 50 15, 48.5 25.5 C 56.5 26, 56 38, 47.5 38 Z')",
        offsetAnchor: '50% 50%',
        offsetRotate: '0deg',
        animationDelay: '1.8s',
      }}
    >
      <span
        style={{
          position: 'absolute',
          left: '-1.8px',
          top: '-14.2px',
          width: '16px',
          height: '16px',
          display: 'block',
        }}
      >
        <svg
          width="16"
          height="16"
          style={{ display: 'block' }}
          viewBox="0 0 20 20"
          fill="none"
          stroke="#1E2340"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2.2 17.8 L4 12.5 L14.5 2 a1.9 1.9 0 0 1 2.7 2.7 L6.7 15.2 Z" fill="#FFFFFF" />
          <path d="M4 12.5 l2.7 2.7" stroke="#11875A" />
        </svg>
      </span>
    </span>
  </span>
);

export const certDoodles = [CodeBracesDoodle, CloudDoodle, LaptopDoodle, HalfCloudDoodle];
