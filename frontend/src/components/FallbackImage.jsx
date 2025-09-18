import React, { useState } from 'react';

// Uses Unsplash Source to fetch a relevant stock image when the provided src is missing or fails.
// It uses the `alt` text as the search query when available; otherwise falls back to 'travel'.
export default function FallbackImage({ src, alt = '', className = '', query: explicitQuery = '' }) {
  const [failed, setFailed] = useState(false);
  // Prefer explicitQuery (place/location) when provided; otherwise derive from alt or fallback to 'travel'
  const baseQuery = explicitQuery || alt || 'travel';
  const safeQuery = encodeURIComponent(baseQuery.split(' ').slice(0, 4).join(','));
  const unsplashSrc = `https://source.unsplash.com/800x600/?${safeQuery}`;

  // If original src is missing or already failed, show the Unsplash image.
  if (!src || failed) {
    return <img src={unsplashSrc} alt={alt || 'Travel image'} className={className} onError={() => setFailed(true)} />;
  }

  return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
}
