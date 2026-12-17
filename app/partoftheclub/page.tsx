import type { Metadata } from 'next';
import { CaseStudyHeroMux } from '@/components/CaseStudyHeroMux';

export const metadata: Metadata = {
  title: 'Part of the Club',
  robots: { index: false, follow: false },
};

const PLAYBACK_ID = 'A00areZUtRW018xc9Su5kBPVqpDnrSddglJwFsepAB4MQ';

export default function PartOfTheClubPage() {
  return (
    <figure className="screen single">
      <div className="projector">
        <CaseStudyHeroMux playbackId={PLAYBACK_ID} poster={`https://image.mux.com/${PLAYBACK_ID}/thumbnail.webp?time=12&width=1280`} title="Part of the Club" />
      </div>
      <figcaption className="label">Part of the Club</figcaption>
    </figure>
  );
}
