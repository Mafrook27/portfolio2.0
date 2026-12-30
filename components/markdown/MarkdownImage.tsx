import React, { useState } from 'react';
import { ImageOff, Maximize2 } from 'lucide-react';
import { ZoomView } from './ZoomView';

interface MarkdownImageProps {
  src?: string;
  alt: string;
  caption?: string;
}

// A picture inside a post. It fits the post's width (and isn't taller than the
// screen); when that makes it smaller than it really is, a tap opens it bigger.
// Spans, not a figure, because markdown puts pictures inside a paragraph.
// A picture that can't load shows a quiet placeholder instead of a broken icon.
export const MarkdownImage: React.FC<MarkdownImageProps> = ({ src, alt, caption }) => {
  const [failed, setFailed] = useState(!src);
  const [shrunk, setShrunk] = useState(false);
  const [zoomed, setZoomed] = useState(false);

  const measure = (image: HTMLImageElement) =>
    setShrunk(image.naturalWidth > image.clientWidth * 1.2 || image.naturalHeight > image.clientHeight * 1.2);

  if (failed) {
    return (
      <span className="md-figure">
        <span className="md-img-missing">
          <ImageOff size={16} aria-hidden="true" />
          <span>{caption || alt || 'Picture not available'}</span>
        </span>
      </span>
    );
  }

  const image = (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      className="md-img"
      onLoad={(event) => measure(event.currentTarget)}
      onError={() => setFailed(true)}
    />
  );

  return (
    <span className="md-figure">
      {shrunk ? (
        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="md-img-button group"
          aria-label={`Open bigger: ${caption || alt || 'picture'}`}
        >
          {image}
          <span className="md-img-zoom" aria-hidden="true">
            <Maximize2 size={12} />
          </span>
        </button>
      ) : (
        image
      )}
      {caption && <span className="md-caption">{caption}</span>}

      {zoomed && (
        <ZoomView label={caption || alt || 'Picture'} onClose={() => setZoomed(false)}>
          <img src={src} alt={alt} className="mx-auto block max-w-none" />
        </ZoomView>
      )}
    </span>
  );
};

export default MarkdownImage;
