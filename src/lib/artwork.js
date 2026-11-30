/**
 * Artwork registry.
 *
 * No cleared imagery exists for Chudy Almeida. Every file currently sitting in
 * `public/media/` is byte-identical to the Teeroy Tyobee project's assets — a
 * different artist — and the hero frame is a low-resolution screen capture of
 * an unrelated person. None of it may be presented as Chudy Almeida.
 *
 * So this registry deliberately resolves to the abstract placeholder. That is a
 * designed state, not a broken one: the site never shows another artist's face
 * or artwork, and never renders a 404 image.
 *
 * When the artist or management supplies cleared photography and cover art,
 * register the paths here and every component picks them up with no change.
 */

/** The single abstract plate used wherever a cleared asset is not yet available. */
export const PLACEHOLDER_ART = '/media/placeholder-art.svg';

const placeholder = (alt) => ({ src: PLACEHOLDER_ART, alt, width: 1200, height: 1200 });

/**
 * Resolve a release's cover source.
 *
 * Returns `null` while no cleared cover exists, which tells `ReleaseArtwork` to
 * render its designed text-led plate instead of an image.
 */
const CLEARED_COVERS = new Map();

export function coverFor(release) {
  return CLEARED_COVERS.get(release?.id) ?? null;
}

/** True when the release is still showing the pending plate. */
export function isCoverPending(release) {
  return coverFor(release) === null;
}

export const art = {
  heroWide: placeholder('Abstract placeholder artwork pending an approved Chudy Almeida portrait.'),
  artistPortrait: placeholder('Chudy Almeida portrait pending artist approval.'),
  profilePortrait: placeholder('Chudy Almeida portrait pending artist approval.'),
};

export default art;
