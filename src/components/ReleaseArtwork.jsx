import { isCoverPending } from '../lib/artwork.js';

/**
 * Release artwork plate.
 *
 * When a cleared square cover is not yet supplied, renders an architectural
 * vinyl sleeve composition with clean monochrome typography and hairline disc geometry.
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
      <svg className="release-visual__disc" viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="46" />
        <circle cx="60" cy="60" r="32" />
        <circle cx="60" cy="60" r="14" />
        <circle cx="60" cy="60" r="3" />
      </svg>
      <span className="release-visual__top">
        {kind}
        {year ? <> <i>·</i> {year}</> : null}
      </span>
      <span className="release-visual__title" aria-hidden="true">{title}</span>
      <span className="release-visual__meta" aria-hidden="true">Chudy Almeida</span>
    </div>
  );
}
