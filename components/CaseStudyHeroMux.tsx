'use client';

import MuxPlayer from '@mux/mux-player-react/lazy';

export function CaseStudyHeroMux({
  playbackId,
  poster,
  title,
}: {
  playbackId: string;
  poster?: string;
  title: string;
}) {
  return (
    <MuxPlayer
      playbackId={playbackId}
      title={title}
      playsInline
      poster={poster || `https://image.mux.com/${playbackId}/thumbnail.webp`}
      accentColor="#ffdfa8"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        '--media-object-fit': 'contain',
      }}
    />
  );
}
