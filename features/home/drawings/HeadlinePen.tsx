import React from 'react';
import './headlinePen.css';

// A pen that keeps drawing the green line under "and keep it running."
export const HeadlinePen: React.FC = () => (
  <svg aria-hidden="true" className="headline-underline" viewBox="0 0 340 14" fill="none">
    <path
      className="headline-line"
      pathLength="1"
      d="M3 9 C 80 3, 170 12, 240 6 S 320 4, 337 8"
      stroke="#11875A"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <g
      className="headline-pen"
      fill="none"
      stroke="#1E2340"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ opacity: '0' }}
    >
      <path d="M2.2 17.8 L4 12.5 L14.5 2 a1.9 1.9 0 0 1 2.7 2.7 L6.7 15.2 Z" fill="#FFFFFF" />
      <path d="M12.6 3.9 l2.7 2.7" />
      <path d="M4 12.5 l2.7 2.7" stroke="#11875A" />
    </g>
  </svg>
);

export default HeadlinePen;
