import React from 'react';
import './heroRoles.css';

// The four words under the greeting, each with a tiny drawing that matches it.
// Timings live in heroRoles.css.
export const HeroRoles: React.FC = () => (
  <div
    role="img"
    aria-label="frontend, backend, DevOps: full-stack"
    style={{ position: 'relative', width: '176px', height: '40px', margin: '14px 0 0' }}
  >
    <span
      className="role-1"
      style={{
        position: 'absolute',
        left: '0',
        top: '0',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        opacity: '0',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontFamily: 'Caveat, cursive', fontWeight: '700', fontSize: '26px', color: '#DB4B7F' }}>
        frontend
      </span>
      <span style={{ position: 'relative', display: 'block', width: '28px', height: '24px' }}>
        <svg
          aria-hidden="true"
          width="28"
          height="24"
          viewBox="0 0 28 24"
          fill="none"
          style={{ position: 'absolute', inset: '0' }}
          stroke="#DB4B7F"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path
            className="role-2"
            pathLength="1"
            style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
            d="M3 3.4 C 10 3, 18 3.3, 25 3.1 C 25.3 10, 25 16, 25.1 21 C 18 21.3, 10 20.9, 3.1 21.1 C 2.8 15, 3.1 9, 3 3.4 Z"
          />
          <path
            className="role-3"
            pathLength="1"
            style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
            d="M3 8 C 10 7.7, 18 8.2, 25 7.9"
          />
        </svg>
        <span
          className="role-4"
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '5.5px',
            top: '4.6px',
            display: 'flex',
            gap: '2px',
            opacity: '0',
          }}
        >
          <i style={{ width: '2.4px', height: '2.4px', borderRadius: '9px', background: '#DB4B7F' }}></i>
          <i
            style={{
              width: '2.4px',
              height: '2.4px',
              borderRadius: '9px',
              background: '#DB4B7F',
              opacity: '.6',
            }}
          ></i>
          <i
            style={{
              width: '2.4px',
              height: '2.4px',
              borderRadius: '9px',
              background: '#DB4B7F',
              opacity: '.35',
            }}
          ></i>
        </span>
        <span
          className="role-5"
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '10px',
            top: '10.5px',
            width: '8px',
            height: '7px',
            borderRadius: '2px',
            background: '#DB4B7F',
            opacity: '0',
          }}
        ></span>
      </span>
    </span>
    <span
      className="role-6"
      style={{
        position: 'absolute',
        left: '0',
        top: '0',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        opacity: '0',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontFamily: 'Caveat, cursive', fontWeight: '700', fontSize: '26px', color: '#1E2340' }}>
        backend
      </span>
      <span style={{ position: 'relative', display: 'block', width: '26px', height: '24px' }}>
        <span
          className="role-10"
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '0',
            top: '13px',
            width: '5px',
            height: '5px',
            borderRadius: '9px',
            background: '#11875A',
            opacity: '0',
          }}
        ></span>
        <span className="role-12" style={{ position: 'absolute', inset: '0', display: 'block' }}>
          <svg
            aria-hidden="true"
            width="26"
            height="24"
            viewBox="0 0 26 24"
            fill="none"
            stroke="#1E2340"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ position: 'absolute', inset: '0' }}
          >
            <path
              className="role-7"
              pathLength="1"
              style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
              d="M3.5 4 C 10 3.6, 16 3.9, 22.5 3.7 C 22.8 10, 22.6 16, 22.6 21.4 C 16 21.7, 10 21.3, 3.6 21.5 C 3.3 15, 3.6 9, 3.5 4 Z"
            />
          </svg>
          <svg
            className="role-9"
            aria-hidden="true"
            width="26"
            height="24"
            viewBox="0 0 26 24"
            fill="none"
            stroke="#1E2340"
            strokeWidth="1.3"
            strokeLinecap="round"
            style={{ position: 'absolute', inset: '0', opacity: '0' }}
          >
            <path d="M8 10.5 q1.6 1.4 3.2 0M14.8 10.5 q1.6 1.4 3.2 0" />
          </svg>
          <span
            className="role-11"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '8.6px',
              top: '9px',
              display: 'flex',
              gap: '5.2px',
              opacity: '0',
            }}
          >
            <i style={{ width: '2.4px', height: '3.2px', borderRadius: '9px', background: '#1E2340' }}></i>
            <i style={{ width: '2.4px', height: '3.2px', borderRadius: '9px', background: '#1E2340' }}></i>
          </span>
          <span
            aria-hidden="true"
            style={{ position: 'absolute', left: '7.5px', top: '16px', display: 'flex', gap: '3px' }}
          >
            <i
              className="role-13"
              style={{
                width: '3px',
                height: '3px',
                borderRadius: '9px',
                background: '#11875A',
                opacity: '.15',
              }}
            ></i>
            <i
              className="role-14"
              style={{
                width: '3px',
                height: '3px',
                borderRadius: '9px',
                background: '#11875A',
                opacity: '.15',
              }}
            ></i>
          </span>
          <span
            className="role-8"
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '20px',
              top: '-6px',
              fontFamily: 'Caveat, cursive',
              fontWeight: '700',
              fontSize: '13px',
              lineHeight: '1',
              color: '#1E2340',
              opacity: '0',
            }}
          >
            z
          </span>
        </span>
      </span>
      <span
        className="role-15"
        style={{
          opacity: '0',
          padding: '2px 6px',
          borderRadius: '6px',
          background: 'rgba(17,135,90,0.12)',
          fontFamily: 'Sora, sans-serif',
          fontSize: '10.5px',
          fontWeight: '800',
          letterSpacing: '.02em',
          color: '#11875A',
        }}
      >
        200 OK
      </span>
    </span>
    <span
      className="role-16"
      style={{
        position: 'absolute',
        left: '0',
        top: '0',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        opacity: '0',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ fontFamily: 'Caveat, cursive', fontWeight: '700', fontSize: '26px', color: '#17A07F' }}>
        DevOps
      </span>
      <span style={{ position: 'relative', display: 'block', width: '84px', height: '32px' }}>
        <svg
          aria-hidden="true"
          width="84"
          height="32"
          viewBox="0 0 84 32"
          fill="none"
          style={{ position: 'absolute', inset: '0' }}
        >
          <path
            className="role-17"
            pathLength="1"
            style={{ strokeDasharray: '1', strokeDashoffset: '1' }}
            d="M5 13.4 C 23 12.4, 46 14.4, 79 13"
            stroke="#17A07F"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <i
          className="role-18"
          style={{
            position: 'absolute',
            left: '1.5px',
            top: '9.5px',
            width: '7px',
            height: '7px',
            borderRadius: '9px',
            opacity: '0',
            display: 'block',
          }}
        >
          <b
            className=""
            style={{
              display: 'block',
              width: '7px',
              height: '7px',
              boxSizing: 'border-box',
              borderRadius: '9px',
              border: '1.6px solid #17A07F',
              background: '#FFFFFF',
            }}
          ></b>
        </i>
        <i
          className="role-19"
          style={{
            position: 'absolute',
            left: '38.5px',
            top: '9.5px',
            width: '7px',
            height: '7px',
            borderRadius: '9px',
            opacity: '0',
            display: 'block',
          }}
        >
          <b
            className="role-22"
            style={{
              display: 'block',
              width: '7px',
              height: '7px',
              boxSizing: 'border-box',
              borderRadius: '9px',
              border: '1.6px solid #17A07F',
              background: '#FFFFFF',
            }}
          ></b>
        </i>
        <i
          className="role-20"
          style={{
            position: 'absolute',
            left: '75.5px',
            top: '9.5px',
            width: '7px',
            height: '7px',
            borderRadius: '9px',
            opacity: '0',
            display: 'block',
          }}
        >
          <b
            className="role-24"
            style={{
              display: 'block',
              width: '7px',
              height: '7px',
              boxSizing: 'border-box',
              borderRadius: '9px',
              border: '1.6px solid #17A07F',
              background: '#FFFFFF',
            }}
          ></b>
        </i>
        <span
          className="role-21"
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '2.5px',
            top: '10.5px',
            width: '5px',
            height: '5px',
            borderRadius: '9px',
            background: '#1E2340',
            opacity: '0',
            zIndex: '2',
          }}
        ></span>
        <span
          className="role-18"
          style={{
            position: 'absolute',
            top: '20px',
            fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
            fontSize: '9px',
            fontWeight: '700',
            lineHeight: '1',
            left: '-4px',
            color: '#4A4F68',
            opacity: '0',
          }}
        >
          build
        </span>
        <span
          className="role-19"
          style={{
            position: 'absolute',
            top: '20px',
            fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
            fontSize: '9px',
            fontWeight: '700',
            lineHeight: '1',
            left: '33px',
            opacity: '0',
          }}
        >
          <span className="role-23">test</span>
        </span>
        <span
          className="role-20"
          style={{
            position: 'absolute',
            top: '20px',
            fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
            fontSize: '9px',
            fontWeight: '700',
            lineHeight: '1',
            left: '70px',
            opacity: '0',
          }}
        >
          <span className="role-25">live</span>
        </span>
      </span>
    </span>
    <span
      className="role-26"
      style={{
        position: 'absolute',
        left: '0',
        top: '0',
        height: '40px',
        display: 'flex',
        alignItems: 'center',
        gap: '0',
        opacity: '0',
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{ position: 'relative', display: 'flex', alignItems: 'flex-end', gap: '7px' }}>
        <span
          style={{
            fontFamily: 'Caveat, cursive',
            fontWeight: '700',
            fontSize: '28px',
            lineHeight: '1.15',
            color: '#11875A',
          }}
        >
          full-stack
        </span>
        <span
          aria-hidden="true"
          style={{
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-end',
            width: '26px',
            height: '37px',
            marginBottom: '3px',
          }}
        >
          <span
            className="role-29"
            style={{ display: 'block', flexShrink: '0', opacity: '0', marginBottom: '2px' }}
          >
            <svg
              aria-hidden="true"
              style={{ display: 'block' }}
              width="26"
              height="10"
              viewBox="0 0 26 10"
              fill="none"
              stroke="#DB4B7F"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <rect x="1" y="1" width="24" height="8" rx="2" fill="#FCE3EC" />
              <path d="M1.5 4h23" strokeWidth="1.1" />
              <circle cx="4" cy="2.5" r=".55" fill="#DB4B7F" stroke="none" />
              <circle cx="6" cy="2.5" r=".55" fill="#DB4B7F" stroke="none" />
            </svg>
          </span>
          <span
            className="role-28"
            style={{ display: 'block', flexShrink: '0', opacity: '0', marginBottom: '2px' }}
          >
            <svg
              aria-hidden="true"
              style={{ display: 'block' }}
              width="26"
              height="10"
              viewBox="0 0 26 10"
              fill="none"
              stroke="#1E2340"
              strokeWidth="1.5"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <rect x="1" y="1" width="24" height="8" rx="2" fill="#EEF0F6" />
              <path d="M5 5h7" strokeWidth="1.2" />
              <circle cx="18" cy="5" r=".9" fill="#11875A" stroke="none" />
              <circle cx="21" cy="5" r=".9" fill="#11875A" stroke="none" />
            </svg>
          </span>
          <span className="role-27" style={{ display: 'block', flexShrink: '0', opacity: '0' }}>
            <svg
              aria-hidden="true"
              style={{ display: 'block' }}
              width="26"
              height="11"
              viewBox="0 0 26 11"
              fill="none"
              stroke="#17A07F"
              strokeWidth="1.5"
              strokeLinejoin="round"
            >
              <path d="M2 3 v5 c0 1.6 5 2.5 11 2.5 s11 -.9 11 -2.5 v-5" fill="#DDF5EC" />
              <ellipse cx="13" cy="3" rx="11" ry="2.2" fill="#F3FAF7" />
            </svg>
          </span>
          <span
            className="role-31"
            style={{
              position: 'absolute',
              left: '10.5px',
              top: '4px',
              width: '5px',
              height: '5px',
              borderRadius: '9px',
              opacity: '0',
              boxShadow: '0 0 0 1.5px #FFFFFF',
              zIndex: '2',
            }}
          >
            <i
              className="role-32"
              style={{
                display: 'block',
                width: '5px',
                height: '5px',
                borderRadius: '9px',
                background: '#DB4B7F',
              }}
            ></i>
          </span>
        </span>
        <svg
          aria-hidden="true"
          width="134"
          height="10"
          viewBox="0 0 134 10"
          fill="none"
          style={{ position: 'absolute', left: '0', bottom: '-5px' }}
        >
          <path
            className="role-30"
            d="M2 6 C 38 2, 78 9, 132 4"
            stroke="#11875A"
            strokeWidth="2.6"
            strokeLinecap="round"
            style={{ strokeDasharray: '140' }}
          />
        </svg>
      </span>
    </span>
  </div>
);

export default HeroRoles;
