import type { Metadata } from 'next';
import { CaseStudyHeroMux } from '@/components/CaseStudyHeroMux';

export const metadata: Metadata = {
  title: '1999ad',
  robots: { index: false, follow: false },
};

const PLAYBACK_ID = 'U9MMJRxXVeboGhvjxvopAdkxYjkUi00UcbMkroLKpkcg';

export default function PitchPage() {
  return (
    <figure className="screen single">
      <div className="projector">
        <CaseStudyHeroMux playbackId={PLAYBACK_ID} poster={`https://image.mux.com/${PLAYBACK_ID}/thumbnail.webp?time=8&width=1280`} title="1999ad" />
      </div>
      <figcaption className="label">1999ad</figcaption>
    </figure>
  );
}
