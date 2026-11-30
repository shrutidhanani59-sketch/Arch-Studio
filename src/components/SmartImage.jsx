import { useState } from 'react';

// Local fallback so the layout never looks broken if a remote image fails.
const fallback =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#1a1d24"/>
          <stop offset="1" stop-color="#0b0c0f"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="800" fill="url(#g)"/>
      <g fill="none" stroke="#c8a35a" stroke-opacity=".55" stroke-width="3">
        <rect x="300" y="260" width="180" height="420"/>
        <rect x="500" y="160" width="220" height="520"/>
        <rect x="740" y="320" width="160" height="360"/>
        <path d="M240 680H960"/>
      </g>
    </svg>`
  );

export default function SmartImage({ src, alt, className = '', ...rest }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={failed ? fallback : src}
      alt={alt}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
