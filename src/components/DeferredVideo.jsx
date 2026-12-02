import React, { useState } from 'react';

export default function DeferredVideo({ src, label, className = '' }) {
  const [isPlaying, setIsPlaying] = useState(false);

  if (isPlaying) {
    return (
      <video
        src={src}
        autoPlay
        loop
        controls
        muted
        playsInline
        preload="none"
        className={className}
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsPlaying(true)}
      aria-label={`Play ${label}`}
      className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-950 via-[#0c2340] to-slate-900 text-white ${className}`}
    >
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f26522] text-2xl shadow-lg">
        ▶
      </span>
      <span className="px-3 text-center text-sm font-bold">{label}</span>
    </button>
  );
}
