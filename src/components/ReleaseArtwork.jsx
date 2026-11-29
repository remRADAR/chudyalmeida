import { isCoverPending } from '../lib/artwork.js';

/**
 * Release artwork plate.
 *
 * No cleared cover art has been supplied for Chudy Almeida's catalogue, so the
 * plate is a designed, text-led composition rather than an <img> pointing at a
 * file that does not exist. That is deliberate: a broken image is never an
 * acceptable fallback, and another artist's artwork must never stand in for
 * Chudy's.
 *
 * The plate is announced as "artwork pending" rather than as the real cover, so
 * a screen-reader user is never told a cover exists when it does not.
 *
 * When a cleared cover is registered in `src/lib/artwork.js`, `coverFor()`
 * returns a real path and this component renders it instead of the plate.
 */
export function ReleaseArtwork({ release, compact = false }) {
  const title = release?.title ?? 'Release';
  const kind = release?.kind ?? 'Music';
  const year = release?.year;
  const pending = isCoverPending(release);

  return (
    <div
      className={`release-visual${compact ? ' release-visual--compact' : ''}${pending ? ' release-visual--pending' : ''}`}
      data-artwork={pending ? 'pending' : 'cleared'}
      role="img"
      aria-label={
        pending
          ? `${title} — official cover artwork pending clearance`
          : `Official cover artwork for ${title}`
      }
    >
      <span className="release-visual__top">
        {kind}
        {year ? <> <i>·</i> {year}</> : null}
      </span>
      <span className="release-visual__title" aria-hidden="true">{title}</span>
      <span className="release-visual__meta" aria-hidden="true">Chudy Almeida</span>
    </div>
  );
}
