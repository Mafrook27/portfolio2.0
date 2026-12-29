import React from 'react';
import { Mail } from 'lucide-react';
import './envelope.css';

interface EnvelopeProps {
  /** Handwritten address on the front, like "to: mafrook". */
  addressee: string;
  /** The letter that rises out of the envelope. */
  children: React.ReactNode;
}

// A pink envelope that opens once when it comes into view; the letter rises out of it.
// Back, flap, letter and front are stacked layers, so only transforms move.
export const Envelope: React.FC<EnvelopeProps> = ({ addressee, children }) => (
  <div className="envelope">
    <div className="envelope-back" aria-hidden="true" />

    <div className="envelope-flap-wrap" aria-hidden="true">
      <div className="envelope-flap">
        <div className="envelope-face envelope-flap-outside" />
        <div className="envelope-face envelope-flap-inside" />
      </div>
    </div>

    <div className="envelope-pocket">
      <div className="envelope-letter paper-grain">{children}</div>
    </div>

    <div className="envelope-front" aria-hidden="true">
      <div className="envelope-front-paper" />
      <span className="envelope-address handwritten">{addressee}</span>
      <span className="envelope-stamp">
        <Mail size={17} strokeWidth={2.2} />
      </span>
    </div>
  </div>
);

export default Envelope;
